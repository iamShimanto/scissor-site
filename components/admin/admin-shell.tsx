// Admin shell: dark sidebar (260px) + 64px topbar, shared by every
// /admin page. The menu order matches the ADM boards exactly.
//
// Every link here carries prefetch={false} on purpose: the proxy cannot
// tell a prefetch from a real navigation (Next strips the flight headers
// before the proxy sees the request), so a prefetch that is still in
// flight when the session dies gets redirected to /admin/login, and the
// router's follow-up fetch for the login page comes back 404 — console
// noise on every sign-out / expired session. With prefetch off, a click
// is always a real navigation, and the login redirect lands cleanly.
// Admin pages are small (local JSON store), so losing the prefetch costs
// nothing noticeable.
//
// Mobile (below md): the fixed sidebar is hidden and the shell collapses
// to the MOB-03 layout — a dark top bar ("Scissor Admin" + bell + avatar)
// and a fixed bottom tab bar (Dashboard / Bookings / Services / More,
// with More opening a slide-up sheet of the other 11 menu items).
// Desktop (md and up) is unchanged: same sidebar, same topbar, same
// spacing.

"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import type { ReactNode } from "react";
import { signOut } from "./api";

const MENU: { label: string; href: string }[] = [
  { label: "Dashboard", href: "/admin" },
  { label: "Bookings", href: "/admin/bookings" },
  { label: "Services", href: "/admin/services" },
  { label: "Stylists", href: "/admin/stylists" },
  { label: "Customers", href: "/admin/customers" },
  { label: "Transformations", href: "/admin/transformations" },
  { label: "Lookbook", href: "/admin/lookbook" },
  { label: "Reviews", href: "/admin/reviews" },
  { label: "Content", href: "/admin/content" },
  { label: "Offers", href: "/admin/offers" },
  { label: "SEO & Appearance", href: "/admin/seo" },
  { label: "Admins & Roles", href: "/admin/admins" },
  { label: "Media", href: "/admin/media" },
  { label: "Notifications", href: "/admin/notifications" },
  { label: "Settings", href: "/admin/settings" },
];

// The three tabs that stay on the mobile bottom bar; everything else
// lives behind "More".
const TAB_ITEMS = MENU.slice(0, 3);
const MORE_ITEMS = MENU.slice(3);

const TITLES: Record<string, string> = {
  "/admin": "Dashboard Overview",
  "/admin/bookings": "Bookings",
  "/admin/services": "Services & Pricing",
  "/admin/stylists": "Stylists / Team",
  "/admin/customers": "Customers",
  "/admin/transformations": "Transformations",
  "/admin/lookbook": "Lookbook / Gallery",
  "/admin/reviews": "Reviews",
  "/admin/content": "Content Control",
  "/admin/offers": "Offers & Booking Settings",
  "/admin/seo": "SEO & Appearance",
  "/admin/admins": "Admins & Roles",
  "/admin/media": "Media Library",
  "/admin/notifications": "Notifications",
  "/admin/settings": "Settings",
};

function isActive(pathname: string, href: string) {
  return href === "/admin" ? pathname === "/admin" : pathname.startsWith(href);
}

export default function AdminShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [moreOpen, setMoreOpen] = useState(false);
  const title = TITLES[pathname] ?? "Dashboard Overview";
  const mobileTitle = title === "Dashboard Overview" ? "Dashboard" : title;
  const moreActive = MORE_ITEMS.some((item) => isActive(pathname, item.href));

  async function handleSignOut() {
    await signOut();
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <div className="flex min-h-screen bg-[#F7F5F0] text-[#1C1917]">
      {/* No <Toaster> here on purpose: the root layout already mounts the
          single theme-matched one. A second instance would double every toast. */}
      <aside className="fixed inset-y-0 left-0 hidden w-[260px] flex-col bg-[#2F2A26] px-4 py-5 md:flex">
        <Link href="/admin" prefetch={false} className="mb-8 flex items-center gap-3 px-2">
          <span className="flex h-10 w-10 items-center justify-center rounded-[12px] bg-[#92745B] text-[20px] font-extrabold text-white">
            S
          </span>
          <span className="leading-tight">
            <span className="block text-[19px] font-bold text-[#F7F5F0]">Scissor</span>
            <span className="block text-[12px] text-[#C1B3A6]">Admin · Hair Studio</span>
          </span>
        </Link>

        <p className="mb-2 px-3 text-[11px] font-semibold tracking-wider text-[#8A7D72]">MENU</p>
        <nav className="flex-1 space-y-0.5 overflow-y-auto">
          {MENU.map((item) => {
            const active = isActive(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                prefetch={false}
                aria-current={active ? "page" : undefined}
                className={`block rounded-[9px] px-3 py-2.5 text-[14px] ${
                  active
                    ? "bg-[#92745B] font-semibold text-white"
                    : "font-normal text-[#C1B3A6] hover:bg-white/5 hover:text-[#F7F5F0]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="mt-6 rounded-[12px] border border-white/10 bg-white/5 p-4">
          <p className="text-[13.5px] font-semibold text-[#F7F5F0]">214 Wythe Ave, Brooklyn</p>
          <p className="mt-1 text-[12.5px] text-[#C1B3A6]">Tue–Sun · 9 am to 8 pm</p>
          <p className="mt-0.5 text-[12.5px] text-[#C1B3A6]">4.9 · 980+ reviews</p>
        </div>

        <button
          type="button"
          onClick={() => void handleSignOut()}
          className="mt-4 rounded-[9px] px-3 py-2.5 text-left text-[14px] font-medium text-[#C1B3A6] hover:bg-white/5 hover:text-[#F7F5F0]"
        >
          Sign out
        </button>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col md:ml-[260px]">
        {/* Mobile top bar — MOB-03: dark bar, logo + "Scissor Admin",
            bell with the 3-unread badge and the "A" avatar. */}
        <header className="sticky top-0 z-20 flex h-14 items-center justify-between bg-[#2F2A26] px-4 md:hidden">
          <Link href="/admin" prefetch={false} className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-[#92745B] text-[18px] font-extrabold text-white">
              S
            </span>
            <span className="text-[17px] font-bold text-[#F7F5F0]">Scissor Admin</span>
          </Link>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              aria-label="Notifications, 3 unread"
              className="relative flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-[15px] text-[#F7F5F0]"
            >
              <span aria-hidden>🔔</span>
              <span className="absolute -right-0.5 -top-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-[#DC2626] text-[11px] font-bold text-white">
                3
              </span>
            </button>
            <span
              className="flex h-9 w-9 items-center justify-center rounded-full bg-[#92745B] text-[15px] font-bold text-white"
              title="Admin"
            >
              A
            </span>
          </div>
        </header>

        <header className="sticky top-0 z-10 hidden h-16 items-center justify-between gap-4 border-b border-[#E7E0D6] bg-white px-6 md:flex">
          <h1 className="text-[18px] font-bold text-[#1C1917]">{title}</h1>
          <div className="flex items-center gap-3">
            <input
              type="search"
              placeholder="Search bookings, customers…"
              aria-label="Search bookings, customers"
              className="h-10 w-[280px] rounded-full border border-[#E7E0D6] bg-[#F7F5F0] px-4 text-[13.5px] outline-none placeholder:text-[#A8A29E] focus:border-[#92745B]"
            />
            <button
              type="button"
              aria-label="Notifications, 3 unread"
              className="relative flex h-10 w-10 items-center justify-center rounded-full border border-[#E7E0D6] bg-white text-[15px] text-[#78716C]"
            >
              <span aria-hidden>🔔</span>
              <span className="absolute -right-0.5 -top-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-white text-[11px] font-bold text-[#DC2626] ring-1 ring-[#E7E0D6]">
                3
              </span>
            </button>
            <span
              className="flex h-10 w-10 items-center justify-center rounded-full bg-[#92745B] text-[15px] font-bold text-white"
              title="Admin"
            >
              A
            </span>
          </div>
        </header>
        <main className="flex-1 px-4 pb-24 pt-5 md:px-6 md:pb-6 md:pt-6">
          {/* Mobile page heading — the desktop topbar carries the title
              there; on mobile the page itself shows it, as on MOB-03. */}
          <div className="mb-5 md:hidden">
            <h1 className="text-[26px] font-extrabold leading-tight text-[#1C1917]">{mobileTitle}</h1>
            <p className="mt-0.5 text-[13px] text-[#78716C]">Sat 28 Nov 2026 · Sample data for layout only</p>
          </div>
          {children}
        </main>
      </div>

      {/* Mobile bottom tab bar — MOB-03. */}
      <nav className="fixed inset-x-0 bottom-0 z-20 flex bg-[#2F2A26] pb-[env(safe-area-inset-bottom)] md:hidden" aria-label="Admin sections">
        {TAB_ITEMS.map((item) => {
          const active = isActive(pathname, item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              prefetch={false}
              aria-current={active ? "page" : undefined}
              className={`flex flex-1 flex-col items-center gap-0.5 py-3 text-[12.5px] ${
                active ? "font-semibold text-white" : "font-medium text-[#C1B3A6]"
              }`}
            >
              {item.label}
            </Link>
          );
        })}
        <button
          type="button"
          onClick={() => setMoreOpen(true)}
          aria-expanded={moreOpen}
          className={`flex flex-1 flex-col items-center gap-0.5 py-3 text-[12.5px] ${
            moreActive ? "font-semibold text-white" : "font-medium text-[#C1B3A6]"
          }`}
        >
          More
        </button>
      </nav>

      {/* "More" slide-up sheet — the other 11 menu items. */}
      {moreOpen ? (
        <div className="fixed inset-0 z-30 md:hidden" role="dialog" aria-modal="true" aria-label="All admin sections">
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => setMoreOpen(false)}
            className="absolute inset-0 bg-black/50"
          />
          <div className="absolute inset-x-0 bottom-0 max-h-[75vh] overflow-y-auto rounded-t-[20px] bg-[#2F2A26] px-4 pb-8 pt-3">
            <span className="mx-auto mb-3 block h-1 w-10 rounded-full bg-white/25" aria-hidden />
            <div className="mb-2 flex items-center justify-between px-2">
              <p className="text-[15px] font-semibold text-[#F7F5F0]">Menu</p>
              <button
                type="button"
                onClick={() => setMoreOpen(false)}
                className="text-[13.5px] font-medium text-[#C1B3A6]"
              >
                Close
              </button>
            </div>
            <nav className="space-y-0.5">
              {MORE_ITEMS.map((item) => {
                const active = isActive(pathname, item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    prefetch={false}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setMoreOpen(false)}
                    className={`block rounded-[9px] px-3 py-3 text-[14px] ${
                      active
                        ? "bg-[#92745B] font-semibold text-white"
                        : "font-normal text-[#C1B3A6]"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
            <button
              type="button"
              onClick={() => void handleSignOut()}
              className="mt-2 block w-full rounded-[9px] px-3 py-3 text-left text-[14px] font-medium text-[#C1B3A6]"
            >
              Sign out
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
