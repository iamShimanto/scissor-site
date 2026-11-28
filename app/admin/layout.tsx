import type { ReactNode } from "react";
import { connection } from "next/server";
import { Inter } from "next/font/google";
import AdminShell from "@/components/admin/admin-shell";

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
  return (
    <div className={inter.className}>
      <AdminShell>{children}</AdminShell>
    </div>
  );
}
