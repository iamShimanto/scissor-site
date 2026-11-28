"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { heroPhotos, heroRotation, photo } from "@/lib/photos";
import { taka } from "@/lib/money";
import type { SiteBusiness, SiteData } from "@/lib/site-data";
import { Marquee } from "./motion/marquee";

// Hero (research §1.01 + "Hero rotator", ANIMATION-TIMINGS.md §1–2, §4a):
// 3-photo crossfade, 5 s hold per photo, cycle order blow-dry → open
// floor → skin fade, ~2 s crossfade, slow zoom OUT 1.08 → 1.00 over the
// hold. H1 reveals word by word on load: 0.1 s stagger, 0.7 s per word,
// blur 8px → 0. The H1 is ALL WHITE, 112 px desktop / 54 px mobile —
// the tan second line was a clone bug, not the original.
//
// Layout follows the original: the hero photo is 1408×868, inset 16 px
// from the viewport edges, with the pill, H1, subcopy, buttons and the
// most-booked card over it. Mobile is the same photo-background stack
// (391×866 full-bleed), white 54 px H1 — not a cream panel with a dark H1.
//
// Service ticker below: the 7 plural items, large serif tan, moving LEFT,
// ~34.7 px/s — one set ≈1671 px, loop ≈48 s, no hover pause (measured
// with performance.now(); the track carries wide side padding so one
// copy lands on 1671 px).
const HOLD_MS = 5000;

// "01 Hair studio, Brooklyn" pill — matches the original's chip exactly
// (measured from the original with computed styles, 28 Nov 2026):
// 188×32 chip, rgba(245,238,230,0.12) fill, 2px radius, blur(12px),
// 4px/14px/4px/4px padding, 10px gap; "01" in a 29×24 cream box
// (#F7F5F0, 2px radius, 12px/400 black text); label 13px/500 cream.
function StudioPill() {
  return (
    <p className="flex w-fit items-center gap-2.5 rounded-[2px] bg-[rgba(245,238,230,0.12)] py-1 pl-1 pr-3.5 backdrop-blur-md">
      <span className="flex items-center rounded-[2px] bg-[#F7F5F0] px-2 py-1 text-[12px] font-normal leading-4 text-black">
        01
      </span>
      <span className="text-[13px] font-medium text-[#F7F5F0]">Hair studio, Brooklyn</span>
    </p>
  );
}

const heroWords = ["The", "art", "of", "great", "hair."];

export function Hero({
  business,
  mostBooked,
  marquee,
}: {
  business: SiteBusiness;
  mostBooked: SiteData["mostBooked"];
  marquee: string[];
}) {
  const [step, setStep] = useState(0);
  const current = heroRotation[step % heroRotation.length];

  useEffect(() => {
    const timer = setInterval(() => setStep((s) => s + 1), HOLD_MS);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="hero" className="bg-[#F7F5F0]">
      {/* ——— Mobile ——— */}
      <div className="relative overflow-hidden bg-[#2F2A26] md:hidden">
        <div className="absolute inset-0">
          <Crossfade current={current} zoom />
          <div className="absolute inset-0 bg-[#2F2A26]/45" />
        </div>
        <div className="relative px-7 pb-10 pt-[120px]">
          <StudioPill />
          <h1 className="mt-5 text-[54px] font-extrabold leading-[1.05] tracking-tight text-[#F7F5F0]">
            <span className="block">
              {heroWords.slice(0, 3).map((w, i) => (
                <HeroWord key={w} word={w} index={i} />
              ))}
            </span>
            <span className="block">
              {heroWords.slice(3).map((w, i) => (
                <HeroWord key={w} word={w} index={i + 3} />
              ))}
            </span>
          </h1>
          <p className="mt-4 text-base leading-relaxed text-white/90">{business.heroSubhead}</p>
          <div className="mt-6 flex flex-col items-start gap-3">
            <Link
              href="/contact"
              className="btn-wipe btn-wipe-white flex h-[50px] items-center px-7 text-[15px] font-semibold"
            >
              Book a chair →
            </Link>
            <Link
              href="/#services"
              className="btn-wipe btn-wipe-ghost flex h-[50px] items-center px-7 text-[15px] font-semibold"
            >
              Explore services →
            </Link>
          </div>
          {mostBooked && <MostBookedCard mostBooked={mostBooked} />}
        </div>
      </div>

      {/* ——— Desktop ——— */}
      <div className="hidden p-4 md:block">
        <div className="relative min-h-[868px] overflow-hidden rounded-[24px] bg-[#2F2A26]">
          <div className="absolute inset-0">
            <Crossfade current={current} zoom />
            <div className="absolute inset-0 bg-[#2F2A26]/45" />
            <div className="absolute inset-x-0 top-0 h-32 bg-[#2F2A26]/50" />
          </div>

          <div className="relative mx-auto max-w-[1240px] px-5 pb-16 pt-[168px]">
            <div className="max-w-[1100px]">
              <StudioPill />
              <h1 className="mt-6 text-[112px] font-extrabold leading-[1.05] tracking-tight text-[#F7F5F0]">
                <span className="block">
                  {heroWords.slice(0, 3).map((w, i) => (
                    <HeroWord key={w} word={w} index={i} />
                  ))}
                </span>
                <span className="block">
                  {heroWords.slice(3).map((w, i) => (
                    <HeroWord key={w} word={w} index={i + 3} />
                  ))}
                </span>
              </h1>
              <p className="mt-6 max-w-[640px] text-lg leading-relaxed text-white">
                {business.heroSubhead}
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-3">
                <Link
                  href="/contact"
                  className="btn-wipe btn-wipe-white flex h-[50px] items-center px-7 text-[15px] font-semibold"
                >
                  Book a chair →
                </Link>
                <Link
                  href="/#services"
                  className="btn-wipe btn-wipe-ghost flex h-[50px] items-center px-7 text-[15px] font-semibold"
                >
                  Explore services →
                </Link>
              </div>
            </div>

            {mostBooked && <MostBookedCard mostBooked={mostBooked} />}
          </div>
        </div>
      </div>

      {/* Service ticker — the list IS the marquee (no static pills). */}
      <Marquee duration={48} className="bg-[#2F2A26] py-5">
        {marquee.map((item) => (
          <span
            key={item}
            className="flex items-center whitespace-nowrap font-serif text-[28px] font-medium text-[#92745B]"
          >
            <span className="px-[45px]">{item}</span>
            <span className="text-[#C1B3A6]">·</span>
          </span>
        ))}
      </Marquee>
    </section>
  );
}

function MostBookedCard({ mostBooked }: { mostBooked: NonNullable<SiteData["mostBooked"]> }) {
  return (
    <Link
      href="/#services"
      className="mt-16 flex max-w-[560px] items-center gap-4 rounded-[20px] border border-white/25 bg-white/10 p-4 shadow-lg backdrop-blur-md"
    >
      <span className="relative h-24 w-24 shrink-0 overflow-hidden rounded-[12px]">
        <Image
          src={photo(mostBooked.photo)}
          alt="Client with a fresh skin fade and shaped beard"
          fill
          sizes="96px"
          className="object-cover"
        />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-xs font-bold uppercase tracking-wide text-white/70">
          Most booked this week
        </span>
        <span className="mt-1 block text-lg font-semibold leading-snug text-white">
          {mostBooked.name}
        </span>
        <span className="mt-0.5 block text-sm text-white/75">
          {mostBooked.duration}, from {taka(mostBooked.priceFrom)}
        </span>
      </span>
      <span className="shrink-0 text-2xl text-white" aria-hidden="true">
        ↗
      </span>
    </Link>
  );
}

function Crossfade({ current, zoom = false }: { current: number; zoom?: boolean }) {
  return (
    <AnimatePresence>
      <motion.div
        key={current}
        className="absolute inset-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 2, ease: "easeOut" }}
      >
        <motion.div
          className="h-full w-full"
          initial={zoom ? { scale: 1.08 } : undefined}
          animate={zoom ? { scale: 1 } : undefined}
          transition={{ duration: 5, ease: "linear" }}
        >
          <Image
            src={photo(heroPhotos[current].stem)}
            alt={heroPhotos[current].alt}
            fill
            priority={current === 0}
            sizes="100vw"
            className="object-cover"
          />
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

function HeroWord({ word, index }: { word: string; index: number }) {
  return (
    <motion.span
      className="mr-[0.28em] inline-block"
      initial={{ opacity: 0, y: 16, filter: "blur(8px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      transition={{ duration: 0.7, delay: index * 0.1, ease: "easeOut" }}
    >
      {word}
    </motion.span>
  );
}
