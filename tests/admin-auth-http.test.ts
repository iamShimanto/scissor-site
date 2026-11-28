// Admin auth HTTP tests — run with `npm test` (node --test, no extra deps).
// Spawns real `next start` servers (production build) and proves the
// proxy + login flow over HTTP. Needs a production build first: if
// .next/BUILD_ID is missing, the suite builds once, serially.
// Two servers: :3321 with throwaway test-only env values, :3322 with
// the env vars explicitly empty (login must fail closed there).
// The local dev server on :3000 is left alone — these use other ports.

import { after, before, describe, test } from "node:test";
import assert from "node:assert/strict";
import { execSync, spawn, type ChildProcess } from "node:child_process";
import { existsSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const REPO = fileURLToPath(new URL("..", import.meta.url));
const NEXT_BIN = join(REPO, "node_modules", "next", "dist", "bin", "next");

const TEST_PASSWORD = "test-only-password";
const TEST_SECRET = "test-only-secret-value";

const CONFIGURED_PORT = 3321;
const UNCONFIGURED_PORT = 3322;

const dataFile = (port: number) => join(tmpdir(), `scissor-auth-http-${port}-${process.pid}.json`);

function cookieValue(setCookie: string | null): string {
  if (!setCookie) return "";
  return setCookie.split(";")[0].trim();
}

async function waitForHealth(port: number, deadlineMs = 45_000): Promise<void> {
  const started = Date.now();
  for (;;) {
    try {
      const res = await fetch(`http://127.0.0.1:${port}/api/health`);
      if (res.ok) return;
    } catch {
      // Not up yet.
    }
    if (Date.now() - started > deadlineMs) {
      throw new Error(`server on :${port} did not become healthy in ${deadlineMs}ms`);
    }
    await new Promise((r) => setTimeout(r, 500));
  }
}

function startServer(port: number, env: Record<string, string>): ChildProcess {
  const child = spawn(process.execPath, [NEXT_BIN, "start", "-p", String(port)], {
    cwd: REPO,
    env: { ...process.env, ...env },
    stdio: ["ignore", "pipe", "pipe"],
  });
  child.stdout?.on("data", () => {});
  child.stderr?.on("data", () => {});
  return child;
}

let configured: ChildProcess;
let unconfigured: ChildProcess;

before(async () => {
  if (!existsSync(join(REPO, ".next", "BUILD_ID"))) {
    execSync("npm run build", { cwd: REPO, stdio: "pipe", timeout: 300_000 });
  }
  configured = startServer(CONFIGURED_PORT, {
    SCISSOR_ADMIN_PASSWORD: TEST_PASSWORD,
    SCISSOR_ADMIN_SECRET: TEST_SECRET,
    SCISSOR_ADMIN_DATA_FILE: dataFile(CONFIGURED_PORT),
  });
  unconfigured = startServer(UNCONFIGURED_PORT, {
    SCISSOR_ADMIN_PASSWORD: "",
    SCISSOR_ADMIN_SECRET: "",
    SCISSOR_ADMIN_DATA_FILE: dataFile(UNCONFIGURED_PORT),
  });
  await waitForHealth(CONFIGURED_PORT);
  await waitForHealth(UNCONFIGURED_PORT);
}, { timeout: 300_000 });

after(() => {
  configured?.kill("SIGTERM");
  unconfigured?.kill("SIGTERM");
  for (const port of [CONFIGURED_PORT, UNCONFIGURED_PORT]) {
    if (existsSync(dataFile(port))) rmSync(dataFile(port));
  }
});

const base = (port: number) => `http://127.0.0.1:${port}`;

async function login(port: number, password: string, headers: Record<string, string> = {}) {
  return fetch(`${base(port)}/api/admin/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...headers },
    body: JSON.stringify({ password }),
  });
}

describe("admin auth over HTTP", () => {
  test("logged-out GET /admin redirects to /admin/login", async () => {
    const res = await fetch(`${base(CONFIGURED_PORT)}/admin`, { redirect: "manual" });
    assert.ok([301, 302, 303, 307, 308].includes(res.status), `expected redirect, got ${res.status}`);
    assert.match(res.headers.get("location") ?? "", /\/admin\/login/);
  });

  test("logged-out /api/admin/* calls get 401", async () => {
    const get = await fetch(`${base(CONFIGURED_PORT)}/api/admin/services`);
    assert.equal(get.status, 401);
    const patch = await fetch(`${base(CONFIGURED_PORT)}/api/admin/services`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ services: [] }),
    });
    assert.equal(patch.status, 401);
    const restore = await fetch(`${base(CONFIGURED_PORT)}/api/admin/restore`);
    assert.equal(restore.status, 401);
  });

  test("/api/health stays public", async () => {
    for (const port of [CONFIGURED_PORT, UNCONFIGURED_PORT]) {
      const res = await fetch(`${base(port)}/api/health`);
      assert.equal(res.status, 200);
      assert.deepEqual(await res.json(), { ok: true });
    }
  });

  test("wrong password fails, right password sets the cookie, then /admin loads", async () => {
    const wrong = await login(CONFIGURED_PORT, "not-the-password");
    assert.equal(wrong.status, 401);

    const good = await login(CONFIGURED_PORT, TEST_PASSWORD);
    assert.equal(good.status, 200);
    const cookie = cookieValue(good.headers.get("set-cookie"));
    assert.match(cookie, /^scissor-admin-session=v1\./);

    const page = await fetch(`${base(CONFIGURED_PORT)}/admin`, {
      headers: { Cookie: cookie },
      redirect: "manual",
    });
    assert.equal(page.status, 200);

    const api = await fetch(`${base(CONFIGURED_PORT)}/api/admin/services`, {
      headers: { Cookie: cookie },
    });
    assert.equal(api.status, 200);

    // The cookie also opens the sign-in page's redirect: /admin/login
    // sends a signed-in admin straight to the dashboard.
    const loginPage = await fetch(`${base(CONFIGURED_PORT)}/admin/login`, {
      headers: { Cookie: cookie },
      redirect: "manual",
    });
    assert.ok([301, 302, 303, 307, 308].includes(loginPage.status));
    assert.match(loginPage.headers.get("location") ?? "", /\/admin$/);
  });

  test("logout clears the cookie and /admin redirects again", async () => {
    const good = await login(CONFIGURED_PORT, TEST_PASSWORD);
    const cookie = cookieValue(good.headers.get("set-cookie"));
    assert.ok(cookie.length > 0);

    const out = await fetch(`${base(CONFIGURED_PORT)}/api/admin/logout`, {
      method: "POST",
      headers: { Cookie: cookie },
    });
    assert.equal(out.status, 200);
    assert.match(out.headers.get("set-cookie") ?? "", /Max-Age=0/);

    // The cleared (empty) cookie no longer opens the admin.
    const page = await fetch(`${base(CONFIGURED_PORT)}/admin`, {
      headers: { Cookie: "scissor-admin-session=" },
      redirect: "manual",
    });
    assert.ok([301, 302, 303, 307, 308].includes(page.status));
  });

  test("missing env vars → login always fails", async () => {
    const res = await login(UNCONFIGURED_PORT, "anything-at-all");
    assert.equal(res.status, 401);
    const page = await fetch(`${base(UNCONFIGURED_PORT)}/admin`, { redirect: "manual" });
    assert.ok([301, 302, 303, 307, 308].includes(page.status));
  });

  test("logged-out GET of a sidebar page redirects to /admin/login with next=", async () => {
    // Every logged-out page request — prefetch or navigation — gets the
    // login redirect: Next strips the flight headers (RSC,
    // Next-Router-Prefetch) before the proxy sees the request, so the
    // proxy cannot answer prefetches any differently. The prefetch noise
    // itself is fixed by prefetch={false} on the admin shell links; the
    // rendered check in ~/workspace/tools/shots/verify-auth-visual.mjs
    // proves sign-out and expired-session navigation stay clean.
    const res = await fetch(`${base(CONFIGURED_PORT)}/admin/services`, { redirect: "manual" });
    assert.ok([301, 302, 303, 307, 308].includes(res.status));
    assert.match(res.headers.get("location") ?? "", /\/admin\/login\?next=%2Fadmin%2Fservices/);
  });

  test("5 bad tries from one IP → 429 lockout", async () => {
    const ip = { "X-Forwarded-For": "203.0.113.99" };
    for (let i = 0; i < 5; i++) {
      assert.equal((await login(CONFIGURED_PORT, "wrong", ip)).status, 401);
    }
    const locked = await login(CONFIGURED_PORT, "wrong", ip);
    assert.equal(locked.status, 429);
    assert.ok(locked.headers.get("retry-after"));

    // Even the right password is refused while locked out.
    const rightWhileLocked = await login(CONFIGURED_PORT, TEST_PASSWORD, ip);
    assert.equal(rightWhileLocked.status, 429);

    // Another IP is unaffected.
    const other = await login(CONFIGURED_PORT, TEST_PASSWORD, { "X-Forwarded-For": "203.0.113.100" });
    assert.equal(other.status, 200);
  });
});
