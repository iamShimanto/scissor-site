// Admin sign-in — single shared password from env, HMAC-signed session.
//
// DESIGN: one admin, one password, no user table. The password and the
// session secret both come from env (SCISSOR_ADMIN_PASSWORD,
// SCISSOR_ADMIN_SECRET) and are read at call time, never cached at import
// — so tests can swap them and a missing value fails closed immediately.
// A session is just an expiry timestamp signed with HMAC-SHA256; there is
// no server-side session store to leak or keep in sync, and a stolen
// cookie stops working when it expires (7 days) or the secret rotates.
//
// Fail CLOSED everywhere: if either env var is unset, no password is
// accepted and no session token is created or verified — the admin can
// never be opened by default.
//
// Brute-force guard: in-memory per-IP counting, 5 failed tries → 60s
// lockout. The server is a single Node process, so module state is enough;
// this is a speed bump for guessing, not a replacement for a strong
// password or a real identity provider.

import { createHash, createHmac, timingSafeEqual } from "node:crypto";

export const SESSION_COOKIE = "scissor-admin-session";
export const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000; // 7 days
export const MAX_LOGIN_ATTEMPTS = 5;
export const LOGIN_LOCKOUT_MS = 60_000; // 60 seconds

/** True only when BOTH env vars are set and non-empty. */
export function isAuthConfigured(): boolean {
  return Boolean(process.env.SCISSOR_ADMIN_PASSWORD) && Boolean(process.env.SCISSOR_ADMIN_SECRET);
}

function sha256(value: string): Buffer {
  return createHash("sha256").update(value, "utf8").digest();
}

/** Constant-time password check. False for anything but the exact password. */
export function verifyPassword(input: unknown): boolean {
  if (!isAuthConfigured() || typeof input !== "string" || input === "") return false;
  return timingSafeEqual(
    sha256(process.env.SCISSOR_ADMIN_PASSWORD as string),
    sha256(input),
  );
}

function signExpiry(expiry: number, secret: string): string {
  return createHmac("sha256", secret).update(`scissor-admin:v1:${expiry}`, "utf8").digest("hex");
}

/** Mint a session token (`v1.<expiry>.<hmac>`). Null when unconfigured. */
export function createSessionToken(now = Date.now()): string | null {
  if (!isAuthConfigured()) return null;
  const secret = process.env.SCISSOR_ADMIN_SECRET as string;
  const expiry = now + SESSION_TTL_MS;
  return `v1.${expiry}.${signExpiry(expiry, secret)}`;
}

/** True only for a token minted with the current secret that has not expired. */
export function verifySessionToken(token: unknown, now = Date.now()): boolean {
  if (typeof token !== "string") return false;
  if (!isAuthConfigured()) return false;
  const secret = process.env.SCISSOR_ADMIN_SECRET as string;
  const parts = token.split(".");
  if (parts.length !== 3 || parts[0] !== "v1") return false;
  const expiry = Number(parts[1]);
  if (!Number.isFinite(expiry) || expiry <= now) return false;
  const expected = Buffer.from(signExpiry(expiry, secret), "utf8");
  const given = Buffer.from(parts[2], "utf8");
  if (expected.length !== given.length) return false;
  return timingSafeEqual(expected, given);
}

/** True when the request's cookie jar holds a valid session. */
export function hasValidSession(cookieStore: {
  get(name: string): { value: string } | undefined;
}): boolean {
  return verifySessionToken(cookieStore.get(SESSION_COOKIE)?.value);
}

// --- cookie ---------------------------------------------------------------

/**
 * Set-Cookie value for a fresh session. `Secure` is set only when the
 * request actually arrived over HTTPS (x-forwarded-proto from nginx, or
 * the request URL itself) — on plain-http localhost the browser would
 * refuse a Secure cookie, so local sign-in would loop forever.
 */
export function sessionCookie(token: string, secure: boolean): string {
  const attrs = [
    `${SESSION_COOKIE}=${token}`,
    "Path=/",
    "HttpOnly",
    "SameSite=Lax",
    `Max-Age=${SESSION_TTL_MS / 1000}`,
  ];
  if (secure) attrs.push("Secure");
  return attrs.join("; ");
}

/** Set-Cookie value that deletes the session (logout). */
export function clearSessionCookie(): string {
  return `${SESSION_COOKIE}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0`;
}

/** True when the request came in over HTTPS. */
export function isSecureRequest(req: { headers: Headers; url: string }): boolean {
  return req.headers.get("x-forwarded-proto") === "https" || req.url.startsWith("https://");
}

// --- brute-force guard ------------------------------------------------------

type AttemptState = { count: number; lockedUntil: number };
const attempts = new Map<string, AttemptState>();

export function clientIp(req: { headers: Headers }): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim() || "unknown";
  return "unknown";
}

/** True when this IP is inside a lockout window. */
export function loginLockedOut(ip: string, now = Date.now()): { locked: boolean; retryAfterMs: number } {
  const state = attempts.get(ip);
  if (!state) return { locked: false, retryAfterMs: 0 };
  if (state.lockedUntil > now) return { locked: true, retryAfterMs: state.lockedUntil - now };
  if (state.lockedUntil !== 0) attempts.set(ip, { count: 0, lockedUntil: 0 });
  return { locked: false, retryAfterMs: 0 };
}

export function recordFailedLogin(ip: string, now = Date.now()): void {
  const state = attempts.get(ip) ?? { count: 0, lockedUntil: 0 };
  state.count += 1;
  if (state.count >= MAX_LOGIN_ATTEMPTS) state.lockedUntil = now + LOGIN_LOCKOUT_MS;
  attempts.set(ip, state);
}

/** A good login clears the counter so one typo never locks anyone out. */
export function recordSuccessfulLogin(ip: string): void {
  attempts.delete(ip);
}

/** Test helper — clears one IP's counter, or all of them. */
export function resetLoginAttempts(ip?: string): void {
  if (ip) attempts.delete(ip);
  else attempts.clear();
}
