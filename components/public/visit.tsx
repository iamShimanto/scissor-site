"use client";

import Image from "next/image";
import Link from "next/link";
import {
  interpolate,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { useEffect, useRef, useState } from "react";
import type { SiteData } from "@/lib/site-data";
import { photo } from "@/lib/photos";
import { Eyebrow, Reveal } from "./motion/reveal";
import { ScrubHeading } from "./motion/scrub-heading";

// Your Visit (measured live from the original 28 Nov 2026, 1440px + 390px):
// a 2700px section (100vh + 1800px pin) on #1F1C19. A sticky h-screen
// container holds the two-column header (brow + heading left, intro +
// button right) and a flat row of 4 step cards. The cards rise into the row
// one by one as the pin scrolls — each card starts 800px below its resting
// spot and settles in sequence (card 1 first, card 4 last). The resting
// state is a FLAT row: the "cascade" Sir saw is the mid-animation stagger.
// A rail runs across the cards: a tan dot at each card's left edge with a
// #3B3631 line to the next card. Mobile has no pin — the cards stack with
// a 48px gap and rise 48px on entry, no rail.
// Card keyframes below are the SETTLED curve (scroll to a pin position,
// wait ~3s, read): each card rises linearly 800 → 0 over a 0.2-wide window
// of pin progress, staggered by 0.2 (card 1: 0–0.2, card 2: 0.2–0.4,
// card 3: 0.4–0.6, card 4: 0.6–0.8). The original trails the curve on a
// soft spring while scrolling (a jump to p=0.5 still shows card 3 at y≈524
// after 600ms, settling to 400 by ~1.5s), so each card springs toward its
// own keyframed target instead of snapping to it (see VisitCard) — same
// lag, same settled positions.
const CARD_KEYS: [number[], number[]][] = [
  [
    [0, 0.2, 1],
    [800, 0, 0],
  ],
  [
    [0, 0.2, 0.4, 1],
    [800, 800, 0, 0],
  ],
  [
    [0, 0.4, 0.6, 1],
    [800, 800, 0, 0],
  ],
  [
    [0, 0.6, 0.8, 1],
    [800, 800, 0, 0],
  ],
];
const CARD_Y = CARD_KEYS.map(([input, output]) => interpolate(input, output));

// Desktop (md+) only — the pin and the 800px entrances don't apply on
// mobile. A MotionValue so the cards' y-transforms can read it without a
// re-render per scroll frame.
function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState(false);
  // Initialise from matchMedia on the client so desktop cards never flash
  // the mobile 48px offset in the frames before the effect runs.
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

function VisitCard({
  step,
  index,
  pinProgress,
  isDesktopMV,
}: {
  step: SiteData["visitCards"][number];
  index: number;
  pinProgress: MotionValue<number>;
  isDesktopMV: MotionValue<number>;
}) {
  // Mobile rise: the card rises 48px as its top scrolls from 95% to 70% of
  // the viewport. Measured on a plain wrapper (not the transformed card)
  // so the transform can't feed back into its own progress.
  const wrapperRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: cardProgress } = useScroll({
    target: wrapperRef,
    offset: ["start 0.95", "start 0.7"],
  });
  // Desktop: the keyframed target, trailed by its own soft spring (the
  // original does the same — after a jump to p=0.5 every card has covered
  // ~69% of its travel at 600ms, settling by ~1.5s). The spring's source is
  // the pin progress alone, so its initial value is the correct 800 even
  // before the desktop/media-query state hydrates; springing the combined
  // target instead would seed it at the mobile 48 and take seconds to
  // climb out. Mobile: the 48px rise, direct.
  const desktopTarget = useTransform(pinProgress, (p) => CARD_Y[index](p));
  const desktopY = useSpring(desktopTarget, { stiffness: 12, damping: 8 });
  const mobileY = useTransform(cardProgress, (cp) => 48 * (1 - cp));
  const y = useTransform(
    [desktopY, mobileY, isDesktopMV],
    ([dy, my, d]: number[]) => (d ? dy : my),
  );

  return (
    <div ref={wrapperRef} className="w-full md:w-[310px]">
      <motion.div style={{ y }}>
        {step.photo && (
          <div className="relative aspect-[350/280] w-full overflow-hidden rounded-[2px] md:aspect-[286/185] md:w-[286px]">
            <Image
              src={photo(step.photo)}
              alt={step.title}
              fill
              sizes="(max-width: 768px) 350px, 286px"
              className="object-cover"
            />
          </div>
        )}
        {/* Rail (desktop only): tan dot + hairline to the next card. */}
        <div className="relative mt-[21px] hidden h-[14px] w-[310px] md:block" aria-hidden="true">
          <span className="absolute left-0 top-0 h-[14px] w-[14px] rounded-full bg-[#92745B]" />
          <span className="absolute left-[14px] top-1/2 h-px w-[296px] -translate-y-1/2 bg-[#3B3631]" />
        </div>
        <div className="md:w-[286px]">
          <p className="mt-[22px] text-[13px] font-medium leading-[15.6px] tracking-[0.02em] text-[#E5D9CA]">
            Step {step.n}
          </p>
          <h3 className="mt-[10px] text-[30px] font-medium leading-[1.05] tracking-[-0.035em] text-[#F7F5F0] md:text-[44px]">
            {step.title}
          </h3>
          <p className="mt-[10px] text-[16px] leading-[1.6] text-[#C2B8AB]">{step.line}</p>
          {step.duration && (
            <span className="mt-[16px] inline-flex h-[32px] items-center rounded-[2px] bg-[#F7F5F0] px-[12px] text-[13px] font-medium leading-[15.6px] tracking-[0.02em] text-[#302C28]">
              {step.duration}
            </span>
          )}
        </div>
      </motion.div>
    </div>
  );
}

export function Visit({ visitCards }: { visitCards: SiteData["visitCards"] }) {
  const sectionRef = useRef<HTMLElement>(null);
  // Pin progress 0..1 over the 1800px pin (section 100vh + 1800px).
  // The cards spring toward their keyframed targets (see VisitCard).
  const { scrollYProgress: pinProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  const { isDesktopMV } = useIsDesktop();

  // Anchor landing: html has scroll-padding-top:120px and the site-wide
  // section[id] rule adds scroll-margin-top:120px (additive in Chrome, so
  // an anchor would land the section top at viewport 240). The original
  // lands #visit with the section top at viewport 0 (brow at 127, clear of
  // the 90px nav), so cancel the padding with a -120px scroll margin.
  return (
    <section
      id="visit"
      ref={sectionRef}
      style={{ scrollMarginTop: -120 }}
      className="bg-[#1F1C19] font-general md:h-[calc(100vh+1800px)]"
    >
      <div className="md:sticky md:top-0 md:h-screen">
        <div className="mx-auto max-w-[1240px] px-5 pb-20 pt-2 md:px-0 md:pb-0 md:pt-[127px]">
          <header className="md:flex md:items-end md:gap-14">
            <div className="md:flex-1">
              <Reveal>
                <Eyebrow index="07" label="Your visit" dark pill />
              </Reveal>
              <ScrubHeading
                lines={["From first hello to the ~final ~mirror."]}
                dark
                tan="#C9A98A"
                flow
                className="mt-[15px] text-[38px] font-medium leading-[1.02] tracking-[-0.04em] text-[#F7F5F0] md:text-[64px]"
              />
            </div>
            <div className="mt-[29px] md:mt-0 md:w-[455px] md:shrink-0">
              <Reveal delay={0.1}>
                <p className="text-[16px] leading-[1.55] text-[#C2B8AB] md:text-[18px]">
                  Four simple steps, no rush and no surprises. Here is how every visit to
                  Scissor works.
                </p>
              </Reveal>
              <Reveal delay={0.15}>
                <Link
                  href="/contact"
                  className="btn-wipe btn-wipe-cream mt-[26px] flex h-[50px] w-[168px] items-center justify-center px-[24px] text-[16px] font-medium md:mt-[28px]"
                >
                  Book a chair →
                </Link>
              </Reveal>
            </div>
          </header>

          <div className="mt-[129px] grid gap-12 md:mt-[44px] md:grid-cols-4 md:gap-0">
            {visitCards.map((step, i) => (
              <VisitCard
                key={step.n}
                step={step}
                index={i}
                pinProgress={pinProgress}
                isDesktopMV={isDesktopMV}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
