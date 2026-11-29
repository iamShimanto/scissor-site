"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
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
// Layout per Sir's call 29 Nov 17:03: the hero photo is FULL-BLEED —
// it covers the whole viewport width, no cream frame on the sides.
// (The original's photo CONTAINER measures 1888×1048, inset 16 px,
// but its zoomed photo (1.08 → 1.00) covers the full width at every
// sampled moment, so full-bleed is what the eye sees there — and what
// Sir asked for, twice.) Square corners (radius 0). Content column
// x=348, width 1224 (at 1440: x=108). H1 112 px, all white.
// Mobile is the same photo-background stack (391×866 full-bleed), white
// 54 px H1 — not a cream panel with a dark H1.
//
// Service ticker below: the 7 plural items, General Sans 30 px cream
// (#F7F5F0) on a tan #92745B strip 85 px tall, "*" separators, moving
// LEFT, ~34.7 px/s — one set ≈1671 px, loop ≈48 s, no hover pause
// (measured with performance.now(); the track carries wide side padding
// so one copy lands on 1671 px).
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

  // Rotator timer, restartable: clicking a dot jumps to that photo and
  // resets the 5 s hold from the click.
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const startRotation = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => setStep((s) => s + 1), HOLD_MS);
  }, []);
  useEffect(() => {
    startRotation();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [startRotation]);
  const goToPhoto = (index: number) => {
    setStep(index);
    startRotation();
  };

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
      <div className="hidden md:block">
        <div className="relative h-[100vh] min-h-[940px] overflow-hidden bg-[#2F2A26]">
          <div className="absolute inset-0">
            <Crossfade current={current} zoom />
            <div className="absolute inset-0 bg-[#2F2A26]/45" />
            <div className="absolute inset-x-0 top-0 h-32 bg-[#2F2A26]/50" />
          </div>

          <div className="relative mx-auto flex h-full max-w-[1224px] flex-col pb-11 pt-[172px]">
            <div className="max-w-[1100px]">
              <StudioPill />
              <h1 className="mt-6 text-[112px] font-extrabold leading-none tracking-tight text-[#F7F5F0]">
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
              <p className="mt-6 max-w-[460px] text-lg leading-[1.55] text-white">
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

          {/* Photo dots — 3 cream 10×10 SQUARES, bottom-right of the
              photo (measured live from the original 29 Nov 2026,
              1920×1080, re-measured for pass #4): 30×30 buttons at
              x=1820/1836/1852, y=1012, i.e. 22 px from the photo's right
              and bottom edges. The squares are NOT round — the original's
              spans have border-radius 0px (the pass-#3 live check's
              "should be round" was wrong). The real difference is the
              active state: the active dot is full cream (opacity 1) and
              the inactive ones are dimmed to opacity 0.35. Clicking one
              jumps to that photo and restarts the 5 s hold. */}
          <div className="absolute bottom-[22px] right-[22px] z-10 flex" role="group" aria-label="Hero photos">
            {heroRotation.map((photoIndex, i) => (
              <button
                key={photoIndex}
                type="button"
                aria-label={`Show photo ${i + 1}`}
                aria-current={step % heroRotation.length === i}
                onClick={() => goToPhoto(i)}
                className={`flex h-[30px] w-[30px] items-center justify-center ${i > 0 ? "-ml-[14px]" : ""}`}
              >
                <span
                  className={`block h-2.5 w-2.5 bg-[#F7F5F0] ${
                    step % heroRotation.length === i ? "opacity-100" : "opacity-35"
                  }`}
                />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Service ticker — the list IS the marquee (no static pills). */}
      <Marquee duration={48} className="flex h-[85px] items-center bg-[#92745B]">
        {marquee.map((item) => (
          <span
            key={item}
            className="flex items-center whitespace-nowrap font-general text-[30px] font-medium tracking-[-0.9px] text-[#F7F5F0]"
          >
            <span className="px-[32px]">{item}</span>
            <span>*</span>
          </span>
        ))}
      </Marquee>
    </section>
  );
}

function MostBookedCard({ mostBooked }: { mostBooked: NonNullable<SiteData["mostBooked"]> }) {
  // Glass card over the hero photo (measured 29 Nov 2026, 1920×1080):
  // 380×132 at (348,888), rgba(245,238,230,0.12) fill, 2 px radius,
  // blur(16px), padding 12px 24px 12px 12px, gap 20px; thumb 96×96 at
  // (360,906); label sentence case, 13 px/500, #E5D9CA; service name
  // 26 px/500 General Sans, -0.52 px tracking, 188 px wide so "Skin
  // fade and beard" wraps to 2 lines ("Skin fade and" / "beard");
  // price 14 px/400. Stack: label 16 + 7 + name 60 + 4 + price 21 =
  // 108, exactly the card's inner height. The desktop values are md:
  // variants — mobile keeps the old card.
  return (
    <Link
      href="/#services"
      className="mt-16 flex max-w-[560px] items-center gap-4 rounded-[20px] border border-white/25 bg-white/10 p-4 shadow-lg backdrop-blur-md md:mt-auto md:h-[132px] md:w-[380px] md:max-w-none md:gap-5 md:rounded-[2px] md:border-0 md:bg-[rgba(245,238,230,0.12)] md:p-[12px_24px_12px_12px] md:shadow-none md:backdrop-blur-[16px]"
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
        <span className="block text-xs font-bold uppercase tracking-wide text-white/70 md:text-[13px] md:font-medium md:normal-case md:leading-4 md:tracking-normal md:text-[#E5D9CA]">
          Most booked this week
        </span>
        <span className="mt-1 block font-general text-lg font-semibold leading-snug text-white md:mt-[7px] md:w-[188px] md:text-[26px] md:font-medium md:leading-[29.9px] md:tracking-[-0.52px]">
          {mostBooked.name}
        </span>
        <span className="mt-0.5 block text-sm text-white/75 md:mt-1 md:leading-[21px]">
          {mostBooked.duration}, from {taka(mostBooked.priceFrom)}
        </span>
      </span>
      <span className="w-5 shrink-0 text-center text-2xl text-white" aria-hidden="true">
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
          className="relative h-full w-full"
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
