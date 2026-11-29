"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { logoImage, navLinks } from "@/lib/photos";

// Sticky nav (research §0, ANIMATION-TIMINGS.md §11): pinned, never
// hides. Transparent over the hero, solid dark once the hero scrolls
// out — the solid fill is #1F1C19 and the thresholds are MEASURED from
// the original with pixel sampling (28 Nov 2026): mobile ≈ 910 px,
// desktop ≈ 985 px. The old "mobile is ALWAYS solid" rule (and the
// MOB-01-cream claim behind it) was wrong — Sir's screenshot of the
// original's mobile hero proves the nav is transparent at scroll 0.
// ~90 px tall. No height change, no shadow; only the fill changes. The
// logo is the original's own wordmark image (141×24), linking to
// /#hero. "Book a chair" goes to /contact, where the booking form
// lives. The mobile menu panel stays solid dark when open, and the
// hamburger is a 44×44 square button with a 1px light border and 2px
// radius, like the original.
//
// Per-page threshold (pass #4): pages whose hero is NOT a full viewport
// pass `solidAt`. /privacy and /terms have only a 416px dark banner, so
// the default 985px threshold leaves the white header over cream body
// text from scrollY ~340 to ~985 — invisible. (Measured 29 Nov 2026:
// the original NEVER goes solid on /privacy — transparent at every
// scrollY, white logo overlapping the body text — so this is a deliberate
// deviation from the original for legibility, not a fidelity match.)
// Their threshold is 330 desktop / 270 mobile: the cream body reaches
// the nav's bottom edge at scrollY ≈ 342 desktop (banner bottom 432 −
// nav 90) and ≈ 296 mobile, so the nav is solid just before the light
// background slides under it.
export function Nav({ solidAt }: { solidAt?: { desktop: number; mobile: number } }) {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    function onScroll() {
      // Same rule both sizes; only the threshold differs (hero height).
      const threshold =
        window.innerWidth < 768 ? (solidAt?.mobile ?? 910) : (solidAt?.desktop ?? 985);
      setSolid(window.scrollY >= threshold);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [solidAt]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        solid || open ? "bg-[#1F1C19]" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-[90px] max-w-[1224px] items-center justify-between px-5 md:px-0">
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
          {/* "Book a chair" — text + a SEPARATE arrow icon (measured
              29 Nov 2026, 1920×1080): button 168×50, padding 16px 24px,
              10 px gap, arrow 18×18 at x=1530; the arrow is the
              original's own chevron-and-line glyph (24×24 viewBox).
              The 1 px tan #92745B line under the button sits 9 px below
              it, full button width — it lives in this wrapper, not the
              link, because .btn-wipe's overflow:hidden would clip it. */}
          <div className="relative hidden sm:block">
            <Link
              href="/contact"
              className="btn-wipe btn-wipe-light flex h-[50px] items-center gap-2.5 px-6 text-[16px] font-semibold"
            >
              <span>Book a chair</span>
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                className="shrink-0"
              >
                <path
                  d="M 0 0 L 5.5 5.25 L 0 10.5"
                  transform="translate(13.75 6.75)"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M 14.25 0 L 0 0"
                  transform="translate(4.75 12)"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
            <span aria-hidden="true" className="absolute left-0 top-[calc(100%+9px)] h-px w-full bg-[#92745B]" />
          </div>
          <button
            type="button"
            className="flex h-11 w-11 flex-col items-center justify-center gap-1.5 rounded-[2px] border border-white/40 md:hidden"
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
        <nav className="border-t border-white/10 bg-[#1F1C19] px-5 pb-6 pt-2 md:hidden" aria-label="Mobile">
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
