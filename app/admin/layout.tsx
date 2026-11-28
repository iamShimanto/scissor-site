import type { ReactNode } from "react";
import { connection } from "next/server";
import { cookies } from "next/headers";
import { Inter } from "next/font/google";
import AdminShell from "@/components/admin/admin-shell";
import { hasValidSession } from "@/lib/admin-auth";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

// Admin pages always render fresh from the JSON store so an edit shows up
// on the next navigation without a rebuild. `connection()` opts the whole
// /admin segment out of static caching (the project runs with
// cacheComponents on, so `export const dynamic` is not allowed here).
// `instant = false` lets that dynamic access block the render instead of
// failing the prerender.
export const instant = false;

export default async function AdminLayout({ children }: { children: ReactNode }) {
  await connection();
  // Logged-out visitors only ever reach /admin/login — the proxy
  // redirects every other /admin page to it. The sign-in page renders
  // bare, without the sidebar/topbar shell around it.
  if (!hasValidSession(await cookies())) {
    return <div className={inter.className}>{children}</div>;
  }
  return (
    <div className={inter.className}>
      <AdminShell>{children}</AdminShell>
    </div>
  );
}
