"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { SiteData } from "@/lib/site-data";
import { photo } from "@/lib/photos";
import { Eyebrow, Reveal } from "./motion/reveal";
import { ScrubHeading } from "./motion/scrub-heading";

// Lookbook (research §1.09): 14 looks in a horizontal scroll/drag
// strip — "Scroll to flip through the latest work." The fan is driven by
// the strip's own scroll position: the card at the strip's visible centre
// is largest and front-most (320×439, ~0° rotation, scale ~1.00); cards
// shrink and rotate toward both edges (down to ~202×248, scale ~0.49,
// rotation ~±7°), fanning out past the viewport on both sides. No
// counter text anywhere; "Book your look" sits beside the heading and
// goes to tel:.
const CARD_W = 320;
const CARD_H = 439;
const PITCH = 280; // cards overlap by 40 px
const MAX_ROTATE = 7;
const MIN_SCALE = 0.49;

function fanFor(offset: number): { rotate: number; scale: number; y: number } {
  const abs = Math.abs(offset);
  return {
    rotate: Math.max(-MAX_ROTATE, Math.min(MAX_ROTATE, offset * 2.5)),
    scale: Math.max(MIN_SCALE, 1 - abs * 0.17),
    y: Math.min(abs, 3) * 65,
  };
}

export function Lookbook({ lookbook }: { lookbook: SiteData["lookbook"] }) {
  const strip = useRef<HTMLDivElement>(null);
  const [scrollLeft, setScrollLeft] = useState(0);
  const [stripWidth, setStripWidth] = useState(1440);
  const ticking = useRef(false);

  useEffect(() => {
    const el = strip.current;
    if (!el) return;
    const measure = () => setStripWidth(el.clientWidth);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const onScroll = () => {
    if (ticking.current) return;
    ticking.current = true;
    requestAnimationFrame(() => {
      ticking.current = false;
      if (strip.current) setScrollLeft(strip.current.scrollLeft);
    });
  };

  const visibleCentre = scrollLeft + stripWidth / 2;

  return (
    <section id="lookbook" className="overflow-hidden bg-[#F7F5F0] scroll-mt-[120px]">
      <div className="mx-auto max-w-[1440px] px-5 pt-24 md:px-10 md:pt-28">
        <Reveal>
          <Eyebrow index="09" label="Lookbook" />
        </Reveal>
        <div className="mt-6 flex flex-wrap items-end justify-between gap-6">
          <ScrubHeading
            lines={["Fresh from", "tan:the chair."]}
            className="text-[40px] font-extrabold leading-[1.08] tracking-tight md:text-[56px]"
          />
          <Reveal delay={0.1}>
            <a
              href="tel:+17185550147"
              className="btn-wipe btn-wipe-dark flex h-[50px] w-fit items-center px-7 text-[15px] font-semibold"
            >
              Book your look →
            </a>
          </Reveal>
        </div>
        <Reveal delay={0.1}>
          <p className="mt-4 max-w-[640px] text-lg leading-relaxed text-[#78716C]">
            A rolling look at recent cuts, colour and grooming from our floor. Scroll to flip
            through the latest work.
          </p>
        </Reveal>
      </div>

      {/* Fan strip — horizontally scrollable; the fan follows the scroll. */}
      <div
        ref={strip}
        onScroll={onScroll}
        className="mt-12 flex h-[650px] cursor-grab items-start overflow-x-auto pb-4 active:cursor-grabbing"
        aria-label="Lookbook — scroll to flip through the latest work"
      >
        {lookbook.map((look, i) => {
          const cardCentre = i * PITCH + CARD_W / 2;
          const offset = (cardCentre - visibleCentre) / CARD_W;
          const { rotate, scale, y } = fanFor(offset);
          return (
            <div
              key={look.stem}
              className="relative shrink-0 overflow-hidden rounded-[24px] shadow-lg"
              style={{
                width: CARD_W,
                height: CARD_H,
                marginLeft: i === 0 ? 0 : PITCH - CARD_W,
                transform: `translateY(${y}px) rotate(${rotate}deg) scale(${scale})`,
                transformOrigin: "top center",
                zIndex: 10 - Math.min(9, Math.round(Math.abs(offset))),
              }}
            >
              <Image
                src={photo(look.stem)}
                alt={look.label}
                fill
                sizes="320px"
                className="object-cover"
                draggable={false}
              />
            </div>
          );
        })}
      </div>
    </section>
  );
}
