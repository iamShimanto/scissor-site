"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";
import { photo } from "@/lib/photos";
import type { SiteBusiness, SiteData } from "@/lib/site-data";
import { Eyebrow, Reveal } from "./motion/reveal";
import { ScrubHeading } from "./motion/scrub-heading";

// Reviews (research §1.08): the H2 IS "4.9 from 980+ Google reviews".
// One featured review at a time with a large portrait (483×569) on the
// right; quote, name, service line and portrait change IN SYNC — a 0.5 s
// crossfade where all four swap together (AnimatePresence popLayout, so
// the entering quote takes the layout at once). The old mode="wait" let
// the name and ring jump a full beat ahead of the quote — that was the
// desync.
//
// The cycle is the four featured reviewers, 7 s each, in seed order
// Sofia → Kwame → Leah → Daniel, starting at Sofia. Avatar buttons are
// 64×64 with 56×56 photos (aria-label = the reviewer's full name);
// clicking one selects that reviewer and resets the 7 s timer.
//
// The pills strip under the featured review is STATIC — it does not
// auto-scroll (the earlier "30 px/s marquee" reading was a transient as
// the strip settled after scrolling). It is a horizontally scrollable
// strip of the 7 short title + short name pills.
const HOLD_MS = 7000;

export function Reviews({
  business,
  reviews,
  reviewPills,
  defaultIndex = 0,
}: {
  business: SiteBusiness;
  reviews: SiteData["reviews"];
  reviewPills: SiteData["reviewPills"];
  defaultIndex?: number;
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
      <div className="mx-auto max-w-[1440px] px-5 py-24 md:px-10 md:py-28">
        <Reveal>
          <Eyebrow index="08" label="Client reviews" />
        </Reveal>
        <ScrubHeading
          lines={[`${business.rating} from ${business.reviewCount} Google`, "tan:reviews."]}
          className="mt-6 text-[40px] font-extrabold leading-[1.08] tracking-tight md:text-[56px]"
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_483px]">
          <Reveal>
            <div className="flex h-full flex-col justify-between rounded-[28px] border border-[#E7E0D6] bg-white p-7 md:p-10">
              <AnimatePresence mode="popLayout">
                <motion.blockquote
                  key={review.name}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                >
                  <p className="text-xl font-medium leading-relaxed text-[#1C1917] md:text-2xl">
                    “{review.quote}”
                  </p>
                  <footer className="mt-8">
                    <p className="text-base font-bold text-[#1C1917]">— {review.name}</p>
                    <p className="mt-1 text-sm text-[#78716C]">{review.service}</p>
                  </footer>
                </motion.blockquote>
              </AnimatePresence>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="relative h-[569px] w-full overflow-hidden rounded-[28px] bg-[#2F2A26]">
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

        <Reveal delay={0.1}>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            {cycle.map((r, i) => {
              const active = pos % cycle.length === i;
              return (
                <button
                  key={r.name}
                  type="button"
                  onClick={() => setPos(i)}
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
            <p className="ml-1 text-sm text-[#78716C]">{review.name}</p>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="mt-10 flex gap-3 overflow-x-auto pb-2">
            {reviewPills.map((pill) => (
              <span
                key={pill.name}
                className="flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-[#E7E0D6] bg-white px-5 py-2.5 text-sm font-medium text-[#78716C]"
              >
                <span className="text-[#92745B]">★</span> {pill.title}
                <span className="text-[#A8A29E]">— {pill.name}</span>
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
