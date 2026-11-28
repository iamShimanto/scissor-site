// Admin auth tests — run with `npm test` (node --test, no extra deps).
// Uses throwaway test-only env values set on process.env inside the
// tests; no real password or secret appears anywhere in this file.

import { afterEach, beforeEach, describe, test } from "node:test";
import assert from "node:assert/strict";
// @ts-expect-error TS5097 — the .ts extension is required for Node's
// type-stripping test runner; Next resolves the same path fine.
import {
  MAX_LOGIN_ATTEMPTS,
  SESSION_COOKIE,
  SESSION_TTL_MS,
  clearSessionCookie,
  createSessionToken,
  hasValidSession,
  isAuthConfigured,
  loginLockedOut,
  recordFailedLogin,
  recordSuccessfulLogin,
  resetLoginAttempts,
  sessionCookie,
  verifyPassword,
  verifySessionToken,
} from "../lib/admin-auth.ts";

const TEST_PASSWORD = "test-only-password";
const TEST_SECRET = "test-only-secret-value";

const savedEnv = { ...process.env };

beforeEach(() => {
  process.env.SCISSOR_ADMIN_PASSWORD = TEST_PASSWORD;
  process.env.SCISSOR_ADMIN_SECRET = TEST_SECRET;
  resetLoginAttempts();
});

afterEach(() => {
  process.env.SCISSOR_ADMIN_PASSWORD = savedEnv.SCISSOR_ADMIN_PASSWORD;
  process.env.SCISSOR_ADMIN_SECRET = savedEnv.SCISSOR_ADMIN_SECRET;
  resetLoginAttempts();
});

describe("fail closed when env is missing", () => {
  test("no password or no secret → not configured, nothing verifies", () => {
    delete process.env.SCISSOR_ADMIN_PASSWORD;
    assert.equal(isAuthConfigured(), false);
    assert.equal(verifyPassword(TEST_PASSWORD), false);
    assert.equal(createSessionToken(), null);
    assert.equal(verifySessionToken("v1.9999999999999.abc"), false);

    process.env.SCISSOR_ADMIN_PASSWORD = TEST_PASSWORD;
    delete process.env.SCISSOR_ADMIN_SECRET;
    assert.equal(isAuthConfigured(), false);
    assert.equal(verifyPassword(TEST_PASSWORD), false);
    assert.equal(createSessionToken(), null);
  });
});

describe("password check", () => {
  test("right password passes, anything else fails", () => {
    assert.equal(verifyPassword(TEST_PASSWORD), true);
    assert.equal(verifyPassword("wrong-password"), false);
    assert.equal(verifyPassword(""), false);
    assert.equal(verifyPassword(" test-only-password"), false);
    assert.equal(verifyPassword("TEST-ONLY-PASSWORD"), false);
    assert.equal(verifyPassword(undefined), false);
    assert.equal(verifyPassword(123), false);
  });
});

describe("session token", () => {
  test("mint → verify round-trips, and hasValidSession reads the cookie jar", () => {
    const token = createSessionToken();
    assert.ok(token);
    assert.ok(token.startsWith("v1."));
    assert.equal(verifySessionToken(token), true);
    assert.equal(hasValidSession({ get: (name: string) => (name === SESSION_COOKIE ? { value: token } : undefined) }), true);
    assert.equal(hasValidSession({ get: () => undefined }), false);
  });

  test("tampered expiry, tampered signature and wrong secret all fail", () => {
    const token = createSessionToken() as string;
    const [version, expiry, sig] = token.split(".");
    assert.equal(verifySessionToken(`v1.${Number(expiry) + 1000}.${sig}`), false);
    assert.equal(verifySessionToken(`v1.${expiry}.${"0".repeat(sig.length)}`), false);
    assert.equal(verifySessionToken(`v2.${expiry}.${sig}`), false);
    assert.equal(verifySessionToken(version), false);
    assert.equal(verifySessionToken(""), false);
    assert.equal(verifySessionToken(undefined), false);

    process.env.SCISSOR_ADMIN_SECRET = "a-different-test-secret";
    assert.equal(verifySessionToken(token), false);
  });

  test("expired token fails", () => {
    const token = createSessionToken(Date.now() - SESSION_TTL_MS - 1000) as string;
    assert.equal(verifySessionToken(token), false);
  });
});

describe("cookie values", () => {
  test("session cookie is httpOnly + SameSite=Lax + 7-day Max-Age, Secure only on https", () => {
    const cookie = sessionCookie("v1.1.abc", true);
    assert.match(cookie, new RegExp(`^${SESSION_COOKIE}=v1\\.1\\.abc`));
    assert.match(cookie, /HttpOnly/);
    assert.match(cookie, /SameSite=Lax/);
    assert.match(cookie, /Max-Age=604800/);
    assert.match(cookie, /Secure/);

    const plain = sessionCookie("v1.1.abc", false);
    assert.doesNotMatch(plain, /Secure/);
    assert.match(plain, /HttpOnly/);
  });

  test("logout cookie clears the session", () => {
    const cleared = clearSessionCookie();
    assert.match(cleared, new RegExp(`^${SESSION_COOKIE}=;`));
    assert.match(cleared, /Max-Age=0/);
    assert.match(cleared, /HttpOnly/);
  });
});

describe("brute-force guard", () => {
  test("5 failed tries lock the IP out, a good login resets the counter", () => {
    const ip = "203.0.113.7";
    assert.equal(loginLockedOut(ip).locked, false);
    for (let i = 0; i < MAX_LOGIN_ATTEMPTS - 1; i++) {
      recordFailedLogin(ip);
      assert.equal(loginLockedOut(ip).locked, false);
    }
    recordFailedLogin(ip);
    const lock = loginLockedOut(ip);
    assert.equal(lock.locked, true);
    assert.ok(lock.retryAfterMs > 0 && lock.retryAfterMs <= 60_000);

    // The lockout is per-IP: another IP is unaffected.
    assert.equal(loginLockedOut("203.0.113.8").locked, false);

    recordSuccessfulLogin(ip);
    assert.equal(loginLockedOut(ip).locked, false);
  });
});
