"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";
import { photo } from "@/lib/photos";
import type { SiteBusiness, SiteData } from "@/lib/site-data";
import { Eyebrow, Reveal } from "./motion/reveal";

// Reviews (measured live from the original 29 Nov 2026, 1920px): there is
// NO big "4.9 from 980+ Google reviews" heading — the header row is the
// "08 Client reviews" pill on the left and 5 outline stars + "4.9 from
// 980+ Google reviews" in 13px on the right. The featured review is a
// 40px quote (47.2px line height, weight 500) with a tan "99" mark above
// it, the reviewer's name (no dash) + service below, and the avatar row
// under that; a 483×569 portrait (radius 2px) sits on the right. The
// pills strip under the featured review is STATIC tan pills (#E5D9CA,
// radius 8px, "★ title — name") — it does not auto-scroll (the earlier
// "30 px/s marquee" reading was a transient as the strip settled after
// scrolling). It is a horizontally scrollable strip of the short
// title + short name pills.
//
// The cycle is the four featured reviewers, 7 s each, in seed order
// Sofia → Kwame → Leah → Daniel, starting at Sofia. Avatar buttons are
// 64×64 with 56×56 photos (aria-label = the reviewer's full name);
// clicking one selects that reviewer and resets the 7 s timer. The
// avatar row is a FIXED display order — Daniel, Sofia, Kwame, Leah
// (cycle indices [3, 0, 1, 2]) — while the featured review still cycles
// in seed order; the active ring follows the featured review, wherever
// it sits in the row. Quote, name, service and portrait change IN SYNC
// — a 0.5 s crossfade where all four swap together (AnimatePresence
// popLayout, so the entering quote takes the layout at once). The old
// mode="wait" let the name and ring jump a full beat ahead of the quote
// — that was the desync.
const HOLD_MS = 7000;
const AVATAR_ORDER = [3, 0, 1, 2];

export function Reviews({
  business,
  reviews,
  reviewPills,
  defaultIndex = 0,
  eyebrowIndex = "08",
}: {
  business: SiteBusiness;
  reviews: SiteData["reviews"];
  reviewPills: SiteData["reviewPills"];
  defaultIndex?: number;
  // Homepage number; subpages pass their own.
  eyebrowIndex?: string;
}) {
  const featured = reviews.filter((r) => r.featured);
  const cycle = featured.length > 0 ? featured : reviews;
  const [pos, setPos] = useState(defaultIndex % cycle.length);
  const review = cycle[pos % cycle.length];

  useEffect(() => {
    const timer = setInterval(() => setPos((p) => p + 1), HOLD_MS);
    return () => clearInterval(timer);
  }, [pos]);

  return (
    <section id="reviews" className="bg-[#F7F5F0] scroll-mt-[120px]">
      <div className="mx-auto max-w-[1240px] px-5 py-24 md:px-0 md:py-28">
        <Reveal>
          <div className="flex items-center justify-between gap-6">
            <Eyebrow index={eyebrowIndex} label="Client reviews" />
            <p className="flex items-center gap-2 text-[13px] font-medium leading-[15.6px] text-[#6B635B]">
              <span className="flex items-center gap-[2px]" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, i) => (
                  <svg
                    key={i}
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    className="text-[#92745B]"
                  >
                    <path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                  </svg>
                ))}
              </span>
              {business.rating} from {business.reviewCount} Google reviews
            </p>
          </div>
        </Reveal>

        <div className="mt-[72px] grid gap-6 lg:grid-cols-[1fr_483px]">
          <div className="flex flex-col justify-center">
            <span
              aria-hidden="true"
              className="text-[40px] font-medium leading-none text-[#C9A98A]"
            >
              99
            </span>
            <AnimatePresence mode="popLayout">
              <motion.blockquote
                key={review.name}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
              >
                <p className="mt-6 text-[40px] font-medium leading-[1.18] text-[#1C1917]">
                  {review.quote}
                </p>
                <footer className="mt-8">
                  <p className="text-xl font-medium text-[#1C1917]">{review.name}</p>
                  <p className="mt-1 text-sm text-[#78716C]">{review.service}</p>
                </footer>
              </motion.blockquote>
            </AnimatePresence>

            <div className="mt-10 flex flex-wrap items-center gap-3">
              {AVATAR_ORDER.map((cycleIndex) => {
                const r = cycle[cycleIndex];
                const active = pos % cycle.length === cycleIndex;
                return (
                  <button
                    key={r.name}
                    type="button"
                    onClick={() => setPos(cycleIndex)}
                    aria-label={r.name}
                    aria-pressed={active}
                    className={`relative flex h-16 w-16 items-center justify-center overflow-hidden rounded-full transition-all ${
                      active
                        ? "ring-2 ring-[#92745B] ring-offset-2 ring-offset-[#F7F5F0]"
                        : "hover:ring-2 hover:ring-[#92745B]/50 hover:ring-offset-2 hover:ring-offset-[#F7F5F0]"
                    }`}
                  >
                    {r.photo ? (
                      <span className="relative block h-14 w-14 overflow-hidden rounded-full">
                        <Image
                          src={photo(r.photo)}
                          alt={r.name}
                          fill
                          sizes="56px"
                          className="object-cover"
                        />
                      </span>
                    ) : (
                      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#92745B]/70 text-base font-bold text-white">
                        {r.initial}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
          <Reveal delay={0.1}>
            <div className="relative h-[569px] w-full overflow-hidden rounded-[2px]">
              <AnimatePresence mode="popLayout">
                <motion.div
                  key={review.name}
                  className="absolute inset-0"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                >
                  {review.photo ? (
                    <Image
                      src={photo(review.photo)}
                      alt={`${review.name} after a fresh cut at Scissor`}
                      fill
                      sizes="483px"
                      className="object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-[#92745B]">
                      <span className="text-8xl font-extrabold text-white">{review.initial}</span>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.15}>
          <div className="no-scrollbar mt-16 flex gap-3 overflow-x-auto pb-2">
            {reviewPills.map((pill) => (
              <span
                key={pill.name}
                className="flex shrink-0 items-center gap-2 whitespace-nowrap rounded-[8px] bg-[#E5D9CA] px-5 py-2.5 text-sm font-medium text-[#302C28]"
              >
                <span className="text-[#92745B]">★</span> {pill.title}
                <span className="text-[#6B635B]">— {pill.name}</span>
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
