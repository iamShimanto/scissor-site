// Admin sign-in. POST { password } → sets the session cookie on success.
//
// Fail CLOSED: when SCISSOR_ADMIN_PASSWORD / SCISSOR_ADMIN_SECRET are
// unset, every password is wrong — verifyPassword returns false and no
// token is minted. Brute-force guard: 5 bad tries from one IP lock it
// out for 60s (429 + Retry-After).

import { NextResponse, type NextRequest } from "next/server";
import {
  clientIp,
  createSessionToken,
  isSecureRequest,
  loginLockedOut,
  recordFailedLogin,
  recordSuccessfulLogin,
  sessionCookie,
  verifyPassword,
} from "@/lib/admin-auth";

export async function POST(req: NextRequest) {
  const ip = clientIp(req);
  const lock = loginLockedOut(ip);
  if (lock.locked) {
    const retryAfter = Math.ceil(lock.retryAfterMs / 1000);
    return NextResponse.json(
      { error: `Too many tries — wait ${retryAfter}s and try again` },
      { status: 429, headers: { "Retry-After": String(retryAfter) } },
    );
  }

  let body: { password?: unknown };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Body must be valid JSON" }, { status: 400 });
  }

  if (!verifyPassword(body?.password)) {
    recordFailedLogin(ip);
    return NextResponse.json({ error: "Wrong password" }, { status: 401 });
  }

  recordSuccessfulLogin(ip);
  const token = createSessionToken();
  if (!token) {
    return NextResponse.json({ error: "Admin sign-in is not configured" }, { status: 503 });
  }

  const res = NextResponse.json({ ok: true });
  res.headers.set("Set-Cookie", sessionCookie(token, isSecureRequest(req)));
  return res;
}
