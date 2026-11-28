"use client";

import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import Image from "next/image";
import { useRef, useState } from "react";
import { lookbook } from "@/lib/data";
import { photo } from "@/lib/photos";
import { Eyebrow, Reveal } from "./motion/reveal";
import { ScrubHeading } from "./motion/scrub-heading";

// Lookbook (PUB-10): 14 looks in the archive, 5–6 visible at once in a
// fan arc. Scroll-driven, NOT hover (ANIMATION-TIMINGS.md §5): ~0.5 page
// of scroll advances the fan ~1 card. Centre card 0° and highest;
// ±1 card ±2–3° and ~70–90px lower; ±2 ±4–5° ~150px lower;
// ±3 ±6–8° ~200px lower. The 6th card peeks past the right edge —
// intentional, per the board. On mobile the fan becomes a horizontal
// swipe row (MOB-01 shows the lookbook one-up).
const VISIBLE = 6;

function fanStyle(offset: number): { rotate: number; y: number } {
  const abs = Math.abs(offset);
  if (abs === 0) return { rotate: 0, y: 0 };
  // Angles are TOTALS per card position, not per-step multipliers —
  // the spec reads "±2 ±4–5°", "±3 ±6–8°" (verify 2026-11-28: the old
  // offset * 4.5 / offset * 7 gave ±9° / ±21°, far steeper than the board).
  if (abs === 1) return { rotate: Math.sign(offset) * 2.5, y: 80 };
  if (abs === 2) return { rotate: Math.sign(offset) * 4.5, y: 150 };
  return { rotate: Math.sign(offset) * 7, y: 200 };
}

export function Lookbook() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const [centre, setCentre] = useState(2);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const next = Math.min(
      lookbook.length - 1,
      Math.max(0, Math.round(v * (lookbook.length - 1))),
    );
    setCentre((c) => (c === next ? c : next));
  });

  // Window of 6 around the centre, clamped to the archive ends.
  const start = Math.min(Math.max(0, centre - 2), lookbook.length - VISIBLE);
  const window = lookbook.slice(start, start + VISIBLE);
  const centreInWindow = centre - start;

  return (
    <section id="lookbook" className="overflow-hidden bg-[#F7F5F0]">
      <div className="mx-auto max-w-[1440px] px-5 py-24 md:px-10 md:py-28">
        <Reveal>
          <Eyebrow index="09" label="Lookbook" />
        </Reveal>
        <ScrubHeading
          lines={["Fresh from", "tan:the chair."]}
          className="mt-6 text-[40px] font-extrabold leading-[1.08] tracking-tight md:text-[56px]"
        />
        <Reveal delay={0.1}>
          <p className="mt-4 text-lg text-[#78716C]">14 looks — drag / scroll</p>
        </Reveal>
      </div>

      {/* Mobile: swipe row */}
      <div className="flex gap-4 overflow-x-auto px-5 pb-10 [scroll-snap-type:x_mandatory] md:hidden">
        {lookbook.map((look) => (
          <div
            key={look.stem}
            className="relative aspect-[3/4] w-[78vw] shrink-0 snap-center overflow-hidden rounded-[24px]"
          >
            <Image
              src={photo(look.stem)}
              alt={look.label}
              fill
              sizes="78vw"
              className="object-cover"
            />
            <span className="absolute bottom-3 left-3 rounded-full bg-[#2F2A26]/85 px-3 py-1 text-xs font-semibold text-white">
              {look.label}
            </span>
          </div>
        ))}
      </div>

      {/* Desktop: scroll-driven fan arc */}
      <div ref={ref} className="relative hidden h-[560px] md:block" aria-label="Lookbook fan">
        <div className="absolute left-1/2 top-0 flex -translate-x-1/2 items-start">
          {window.map((look, i) => {
            const offset = i - centreInWindow;
            const { rotate, y } = fanStyle(offset);
            return (
              <motion.div
                key={look.stem}
                className="relative aspect-[3/4] w-[240px] shrink-0 overflow-hidden rounded-[24px] shadow-lg lg:w-[280px]"
                style={{ marginLeft: i === 0 ? 0 : -64, zIndex: 10 - Math.abs(offset) }}
                animate={{ rotate, y }}
                transition={{ duration: 0.5, ease: "easeOut" }}
              >
                <Image
                  src={photo(look.stem)}
                  alt={look.label}
                  fill
                  sizes="280px"
                  className="object-cover"
                />
                {offset === 0 && (
                  <span className="absolute bottom-3 left-3 rounded-full bg-[#2F2A26]/85 px-3 py-1 text-xs font-semibold text-white">
                    {look.label}
                  </span>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>

      <div className="mx-auto max-w-[1440px] px-5 pb-24 md:px-10 md:pb-28">
        <Reveal>
          <p className="text-sm text-[#78716C]">
            6th look peeks past the right edge — intentional, scroll to see it.
          </p>
          <p className="mt-1 text-sm text-[#78716C]">
            14 looks in the full gallery — {VISIBLE} shown here. Tap any look to book it.
          </p>
          <button
            type="button"
            onClick={() =>
              setCentre((c) => (c + 1) % lookbook.length)
            }
            className="btn-wipe btn-wipe-dark mt-6 flex h-11 w-fit items-center rounded-full px-6 text-[15px] font-semibold"
          >
            See all 14 looks →
          </button>
          <p className="mt-3 text-sm text-[#A8A29E]">
            Showing look {centre + 1} of 14 — {lookbook[centre].label}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
