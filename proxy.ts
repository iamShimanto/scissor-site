// Admin gate (Next 16 `proxy` convention — middleware is deprecated).
// Runs before /admin pages and /api/admin/* render:
//
// - /admin/login, /api/admin/login and /api/admin/logout are public —
//   the login form has to be reachable to sign in at all.
// - Every other /admin/* page without a valid session redirects to
//   /admin/login (with ?next= so a good login lands back where it was going).
// - Every other /api/admin/* call without a valid session gets a 401.
// - /api/health is not matched here and stays public.
//
// The proxy cannot tell a prefetch from a real navigation: Next strips
// the flight headers (RSC, Next-Router-Prefetch, state tree) before the
// proxy sees the request (adapter.js — "users only see page requests").
// So the proxy answers every logged-out page request with the login
// redirect, and the prefetch noise is fixed where prefetches are issued
// instead: the admin sidebar links use prefetch={false} (see
// components/admin/admin-shell.tsx). The rendered check in
// ~/workspace/tools/shots/verify-auth-visual.mjs proves sign-out and
// expired-session navigation land on /admin/login with no failed requests.

import { NextResponse, type NextRequest } from "next/server";
import { hasValidSession } from "./lib/admin-auth";

const PUBLIC_PATHS = ["/api/admin/login", "/api/admin/logout"];

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const authed = hasValidSession(request.cookies);

  // Signed-in admins never need the sign-in page — send them to the dashboard.
  if (pathname === "/admin/login") {
    return authed
      ? NextResponse.redirect(new URL("/admin", request.url))
      : NextResponse.next();
  }

  if (PUBLIC_PATHS.includes(pathname)) return NextResponse.next();
  if (authed) return NextResponse.next();

  if (pathname.startsWith("/api/admin/")) {
    return NextResponse.json({ error: "Unauthorized — please sign in" }, { status: 401 });
  }

  const login = new URL("/admin/login", request.url);
  login.searchParams.set("next", pathname);
  return NextResponse.redirect(login);
}

export const config = {
  matcher: ["/admin/:path*", "/api/admin/:path*"],
};
