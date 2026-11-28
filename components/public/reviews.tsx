"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";
import { business, reviews } from "@/lib/data";
import { photo } from "@/lib/photos";
import { Eyebrow, Reveal } from "./motion/reveal";
import { Marquee } from "./motion/marquee";

// Reviews (PUB-09): 4.9 + 980+ Google reviews, featured quote, avatar
// selector row (active avatar ringed in tan), and the short-quote pills
// as a marquee — 78s loop, NO hover pause (ANIMATION-TIMINGS.md §4b;
// measured 30 px/s on the original, one set ≈2330px, hovered speed
// identical to unhovered). The featured review auto-rotates every 7s
// with a 0.5s fade only (§7), in the order Daniel → Sofia → Kwame →
// Leah → …; clicking an avatar jumps to that review and restarts the timer.
const HOLD_MS = 7000;
const ORDER = [0, 1, 3, 4, 2, 5, 6]; // Daniel, Sofia, Kwame, Leah, Priya, Tom, Mina

export function Reviews() {
  const [pos, setPos] = useState(0);
  const review = reviews[ORDER[pos % ORDER.length]];

  useEffect(() => {
    const timer = setInterval(() => setPos((p) => p + 1), HOLD_MS);
    return () => clearInterval(timer);
  }, [pos]);

  return (
    <section id="reviews" className="bg-[#F7F5F0]">
      <div className="mx-auto max-w-[1440px] px-5 py-24 md:px-10 md:py-28">
        <Reveal>
          <Eyebrow index="08" label="Client reviews" />
        </Reveal>

        <Reveal delay={0.05}>
          <div className="mt-6 flex flex-wrap items-end gap-5">
            <p className="text-7xl font-extrabold leading-none text-[#1C1917] md:text-8xl">
              {business.rating}
            </p>
            <div className="pb-2">
              <p className="text-2xl tracking-wide text-[#92745B]" aria-label="5 out of 5 stars">
                ★★★★★
              </p>
              <p className="mt-1 text-sm font-medium text-[#78716C]">
                {business.reviewCount} Google reviews
              </p>
            </div>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_380px]">
          <Reveal>
            <div className="flex h-full flex-col justify-between rounded-[28px] border border-[#E7E0D6] bg-white p-7 md:p-10">
              <AnimatePresence mode="wait">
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
            <div className="relative aspect-[4/3] h-full min-h-[280px] overflow-hidden rounded-[28px] bg-[#2F2A26] lg:aspect-auto">
              <AnimatePresence mode="wait">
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
                      sizes="(max-width: 1024px) 100vw, 380px"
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
            {reviews.map((r, i) => {
              const active = ORDER[pos % ORDER.length] === i;
              return (
                <button
                  key={r.name}
                  type="button"
                  onClick={() => setPos(ORDER.indexOf(i))}
                  aria-label={`Show review by ${r.name}`}
                  aria-pressed={active}
                  className={`flex h-12 w-12 items-center justify-center rounded-full text-base font-bold transition-all ${
                    active
                      ? "bg-[#92745B] text-white ring-2 ring-[#92745B] ring-offset-2 ring-offset-[#F7F5F0]"
                      : "bg-[#92745B]/70 text-white hover:bg-[#92745B]"
                  }`}
                >
                  {r.initial}
                </button>
              );
            })}
            <p className="ml-1 text-sm text-[#78716C]">
              {review.name}
              {review.featured ? " — featured review" : ""}
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <Marquee duration={78} className="mt-10">
            {reviews.map((r) => (
              <span
                key={r.name}
                className="mx-4 flex items-center gap-2 whitespace-nowrap rounded-full border border-[#E7E0D6] bg-white px-14 py-2.5 text-sm font-medium text-[#78716C]"
              >
                <span className="text-[#92745B]">★</span> {r.short}
              </span>
            ))}
          </Marquee>
          <p className="mt-6 text-sm text-[#78716C]">
            Short quotes from Google reviews — full reviews on the Google profile.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
