"use client";

import Link from "next/link";
import { motion, useScroll } from "framer-motion";
import { useRef } from "react";
import { business, whyScissor } from "@/lib/data";
import { Eyebrow, Reveal } from "./motion/reveal";

// Why Scissor (PUB-05, dark): four reasons as a scroll-linked card stack.
// The cards stack sticky while a progress line on the side fills with the
// section's scroll progress (~1 viewport per card, ANIMATION-TIMINGS.md
// §3/§10) — timer-free, scroll-driven.
export function Why() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.7", "end 0.7"],
  });

  return (
    <section id="why" className="bg-[#2F2A26]">
      <div className="mx-auto max-w-[1440px] px-5 py-24 md:px-10 md:py-28">
        <Reveal>
          <Eyebrow index="04" label="Why Scissor" dark />
        </Reveal>
        <h2 className="mt-6 text-[40px] font-extrabold leading-[1.08] tracking-tight text-[#F7F5F0] md:text-[56px]">
          Four reasons people stay.
        </h2>
        <Reveal delay={0.1}>
          <p className="mt-4 text-lg text-[#C1B3A6]">
            The same standard, every chair, every visit.
          </p>
        </Reveal>

        <div ref={ref} className="relative mt-14">
          {/* Progress rail — fills as the four cards scroll past. */}
          <div className="absolute bottom-0 left-0 top-0 hidden w-px bg-white/15 md:block" aria-hidden="true">
            <motion.div
              className="w-px origin-top bg-[#92745B]"
              style={{ scaleY: scrollYProgress, height: "100%" }}
            />
          </div>

          <div className="md:pl-10">
            {whyScissor.map((reason, i) => (
              <div key={reason.n} className="md:sticky md:top-[110px]" style={{ zIndex: i + 1 }}>
                <Reveal delay={0}>
                  <div className="mb-5 rounded-[28px] border border-white/10 bg-[#3A342F] p-7 md:mb-8 md:p-10">
                    <p className="text-sm font-bold text-[#92745B]">{reason.n} / 04</p>
                    <p className="mt-5 text-[56px] font-extrabold leading-none text-[#92745B]">
                      {reason.n}
                    </p>
                    <h3 className="mt-5 text-2xl font-bold text-[#F7F5F0] md:text-3xl">
                      {reason.title}
                    </h3>
                    <p className="mt-2 max-w-[520px] text-base leading-relaxed text-[#C1B3A6]">
                      {reason.line}
                    </p>
                  </div>
                </Reveal>
              </div>
            ))}
          </div>
        </div>

        <Reveal delay={0.1}>
          <p className="mt-12 text-[15px] font-medium text-[#C1B3A6]">
            {`★ ${business.rating} · ${business.reviewCount} Google reviews — the reasons show up in the reviews.`}
          </p>
          <div className="mt-6 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <Link
              href="#booking"
              className="btn-wipe btn-wipe-light flex h-12 items-center rounded-full px-7 text-[15px] font-semibold"
            >
              Book a chair →
            </Link>
            <p className="text-[13px] text-[#8A7D72]">
              {`Twelve stylists, one floor — walk-ins welcome ${business.hours}.`}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
