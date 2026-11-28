"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { logoImage, navLinks } from "@/lib/photos";

// Sticky nav (research §0, ANIMATION-TIMINGS.md §11): pinned, never
// hides. Transparent over the hero, solid dark once the hero scrolls
// out — threshold scrollY ≈ 900–1000 px. ~90 px tall. No height change,
// no shadow; only the fill changes. The logo is the original's own
// wordmark image (141×24), linking to /#hero. "Book a chair" goes to
// /contact, where the booking form lives.
// Mobile is ALWAYS solid dark: the MOB-01 hero top is cream, so white
// type on a transparent bar is unreadable at scroll 0 (verify 2026-11-28
// — SCISSOR wordmark + hamburger were invisible on cream).
export function Nav() {
  const [solid, setSolid] = useState(false);
  const [narrow, setNarrow] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const apply = () => setNarrow(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    function onScroll() {
      setSolid(window.scrollY >= 950);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        solid || open || narrow ? "bg-[#2F2A26]" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-[90px] max-w-[1440px] items-center justify-between px-5 md:px-10">
        <Link href="/#hero" aria-label="Scissor — home">
          <Image
            src={logoImage.src}
            alt={logoImage.alt}
            width={141}
            height={24}
            priority
            className="h-6 w-[141px]"
          />
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Main">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-[15px] font-medium text-[#C1B3A6] transition-colors hover:text-white"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/contact"
            className="btn-wipe btn-wipe-light hidden h-[50px] items-center px-5 text-[15px] font-semibold sm:flex"
          >
            Book a chair →
          </Link>
          <button
            type="button"
            className="flex h-11 w-11 flex-col items-center justify-center gap-1.5 rounded-full md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            <span className={`h-0.5 w-6 bg-white transition-transform ${open ? "translate-y-2 rotate-45" : ""}`} />
            <span className={`h-0.5 w-6 bg-white transition-opacity ${open ? "opacity-0" : ""}`} />
            <span className={`h-0.5 w-6 bg-white transition-transform ${open ? "-translate-y-2 -rotate-45" : ""}`} />
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-white/10 bg-[#2F2A26] px-5 pb-6 pt-2 md:hidden" aria-label="Mobile">
          {[...navLinks, { label: "Book a chair", href: "/contact" }].map((link) => (
            <Link
              key={link.href + link.label}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block border-b border-white/5 py-4 text-base font-medium text-[#F7F5F0]"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
