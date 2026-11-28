// Admin sign-out. POST → clears the session cookie. No auth needed to
// clear a cookie — logging out can never make anything less safe.

import { NextResponse } from "next/server";
import { clearSessionCookie } from "@/lib/admin-auth";

export async function POST() {
  const res = NextResponse.json({ ok: true });
  res.headers.set("Set-Cookie", clearSessionCookie());
  return res;
}
