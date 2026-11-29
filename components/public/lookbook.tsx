"use client";

import Image from "next/image";
import {
  interpolate,
  motion,
  useMotionValue,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { useEffect, useRef, useState } from "react";
import type { SiteData } from "@/lib/site-data";
import { photo } from "@/lib/photos";
import { Eyebrow, Reveal } from "./motion/reveal";
import { ScrubHeading } from "./motion/scrub-heading";

// Lookbook (measured live from the original 28 Nov 2026, 1440px + 390px,
// re-measured 29 Nov at 1920px): a 4642px section (100vh + 3562px) on
// #E5D9CA. The header scrolls normally; below it a fan of 14 square-corner
// photos is pinned by a sticky strip (top 243px desktop / 368px mobile)
// while the PAGE scroll turns the wheel — the fan is NOT strip-scroll
// driven. Each photo is 405×555 at 1920px (desktop geometry scales by
// vw/1920, so 1440px gives ~304×416) / 99×138 (mobile); adjacent centres
// are 367px / 111px apart at 1920px, so the photos overlap with no gaps.
// Rotation is 2.4° per step (capped ±14°), scale 1 − 0.11·|offset| (floor
// 0.49), and the photos drop along an arc (y-curve below). The wheel centre
// c goes 0 → 13 over the pin; photos wrap around the ring (offset in
// [−7, 7)) so the fan is endless. z-index falls 10 per step from the
// centre photo.
// Wheel keyframes: page-scroll progress (0 at the section top, 1 at the
// end of the pin) → wheel centre c. y-curves: the bbox-top drop in px for
// |offset| 0..6 (desktop, then mobile).
const WHEEL_P = [
  0, 0.11, 0.176, 0.243, 0.309, 0.375, 0.441, 0.508, 0.574, 0.64, 0.706,
  0.773, 0.839, 0.905, 0.971, 1,
];
const WHEEL_C = [
  0, 0.04, 0.846, 1.79, 2.75, 3.71, 4.67, 5.63, 6.6, 7.56, 8.52, 9.49,
  10.45, 11.41, 12.39, 13,
];
const WHEEL = interpolate(WHEEL_P, WHEEL_C);
const Y_DESK = [0, 65, 156, 273, 417, 450, 449];
const Y_MOB = [0, 16, 38, 66, 101, 109, 108];

function yCurve(absO: number, curve: number[]): number {
  const last = curve.length - 1;
  const clamped = Math.min(absO, last);
  const i = Math.min(Math.floor(clamped), last - 1);
  const f = clamped - i;
  return curve[i] + (curve[i + 1] - curve[i]) * f;
}

function photoGeometry(index: number, c: number, isDesktop: boolean) {
  // Desktop geometry scales with the viewport (base size at 1920px);
  // mobile is fixed, as measured.
  const vw = typeof window !== "undefined" ? window.innerWidth : 1440;
  const s = isDesktop ? vw / 1920 : 1;
  const W = isDesktop ? 405 * s : 99;
  const H = isDesktop ? 555 * s : 138;
  const PITCH = isDesktop ? 367 * s : 111;
  const centreX = vw / 2;
  let o = index - c;
  while (o < -7) o += 14;
  while (o >= 7) o -= 14;
  const rotate = Math.max(-14, Math.min(14, o * 2.4));
  const scale = Math.max(0.49, 1 - Math.abs(o) * 0.11);
  const y = yCurve(Math.abs(o), isDesktop ? Y_DESK : Y_MOB);
  const rad = (Math.abs(rotate) * Math.PI) / 180;
  const bboxW = (W * Math.cos(rad) + H * Math.sin(rad)) * scale;
  const bboxH = (W * Math.sin(rad) + H * Math.cos(rad)) * scale;
  // Position by bbox centre: the rendered photo lands exactly where the
  // original's does, whatever transform origin the original used.
  const cx = centreX + PITCH * o;
  const cy = y + bboxH / 2;
  return {
    left: cx - W / 2,
    top: cy - H / 2,
    rotate,
    scale,
    zIndex: 100 - Math.round(Math.abs(o)) * 10,
  };
}

function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState(false);
  // Initialise from matchMedia on the client so the fan geometry is right
  // from the first frame, before the effect runs.
  const isDesktopMV = useMotionValue(
    typeof window !== "undefined" &&
      window.matchMedia("(min-width: 768px)").matches
      ? 1
      : 0,
  );
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const apply = () => {
      setIsDesktop(mq.matches);
      isDesktopMV.set(mq.matches ? 1 : 0);
    };
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, [isDesktopMV]);
  return { isDesktop, isDesktopMV };
}

function LookPhoto({
  look,
  index,
  wheelProgress,
  isDesktopMV,
}: {
  look: SiteData["lookbook"][number];
  index: number;
  wheelProgress: MotionValue<number>;
  isDesktopMV: MotionValue<number>;
}) {
  const left = useTransform([wheelProgress, isDesktopMV], ([p, d]: number[]) => {
    return photoGeometry(index, WHEEL(p), d === 1).left;
  });
  const top = useTransform([wheelProgress, isDesktopMV], ([p, d]: number[]) => {
    return photoGeometry(index, WHEEL(p), d === 1).top;
  });
  const rotate = useTransform([wheelProgress, isDesktopMV], ([p, d]: number[]) => {
    return photoGeometry(index, WHEEL(p), d === 1).rotate;
  });
  const scale = useTransform([wheelProgress, isDesktopMV], ([p, d]: number[]) => {
    return photoGeometry(index, WHEEL(p), d === 1).scale;
  });
  const zIndex = useTransform([wheelProgress, isDesktopMV], ([p, d]: number[]) => {
    return photoGeometry(index, WHEEL(p), d === 1).zIndex;
  });

  return (
    <motion.div
      className="absolute h-[138px] w-[99px] overflow-hidden md:h-[28.90625vw] md:w-[21.09375vw]"
      style={{ left, top, rotate, scale, zIndex, transformOrigin: "50% 50%" }}
    >
      <Image
        src={photo(look.stem)}
        alt={look.label}
        fill
        sizes="(max-width: 768px) 99px, 405px"
        className="object-cover"
        draggable={false}
      />
    </motion.div>
  );
}

export function Lookbook({ lookbook }: { lookbook: SiteData["lookbook"] }) {
  const sectionRef = useRef<HTMLElement>(null);
  // Wheel progress 0..1 over the pin (section 100vh + 3562px desktop,
  // 100vh + 2919px mobile).
  const { scrollYProgress: wheelProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  const { isDesktopMV } = useIsDesktop();

  // Anchor landing: same -120px scroll margin as Visit — cancels the
  // html scroll-padding-top:120px so #lookbook lands the section top at
  // viewport 0 like the original (brow at 152, clear of the 90px nav).
  return (
    <section
      id="lookbook"
      ref={sectionRef}
      style={{ scrollMarginTop: -120 }}
      className="h-[calc(100vh+2919px)] overflow-x-clip bg-[#E5D9CA] font-general md:h-[calc(100vh+3562px)]"
    >
      <div className="mx-auto max-w-[1240px] px-5 pt-[104px] md:px-0 md:pt-[152px]">
        <header className="md:flex md:items-end md:gap-14">
          <div className="md:flex-1">
            <Reveal>
              <Eyebrow index="09" label="Lookbook" />
            </Reveal>
            <ScrubHeading
              lines={["Fresh from ~the ~chair."]}
              ink="#302C28"
              flow
              className="mt-2 text-[38px] font-medium leading-[1.02] tracking-[-0.04em] text-[#302C28] md:mt-[24px] md:text-[64px]"
            />
          </div>
          <div className="mt-[52px] md:mt-0 md:w-[455px] md:shrink-0">
            <Reveal delay={0.1}>
              <p className="text-[16px] leading-[1.55] text-[#6B635B] md:text-[18px]">
                A rolling look at recent cuts, colour and grooming from our floor. Scroll to
                flip through the latest work.
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <a
                href="tel:+17185550147"
                className="btn-wipe btn-wipe-outline-dark mt-[29px] flex h-[50px] w-[188px] items-center justify-center px-[24px] text-[16px] font-medium md:mt-[28px]"
              >
                Book your look →
              </a>
            </Reveal>
          </div>
        </header>
      </div>

      {/* Fan strip — sticky, full-bleed; the wheel turns with the page. */}
      <div
        className="sticky top-[368px] mt-[357px] h-[138px] md:top-[243px] md:mt-[289px] md:h-[28.90625vw]"
        aria-label="Lookbook — scroll to flip through the latest work"
      >
        {lookbook.map((look, i) => (
          <LookPhoto
            key={look.stem}
            look={look}
            index={i}
            wheelProgress={wheelProgress}
            isDesktopMV={isDesktopMV}
          />
        ))}
      </div>
    </section>
  );
}
