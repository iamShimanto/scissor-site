"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll } from "framer-motion";
import { useRef } from "react";
import type { SiteData } from "@/lib/site-data";
import { photo } from "@/lib/photos";
import { Eyebrow, Reveal } from "./motion/reveal";
import { ScrubHeading } from "./motion/scrub-heading";

// Why Scissor (research §1.04, dark; ANIMATION-TIMINGS.md §3/§10): four
// cards stacked vertically, each with its photo on the right (608×448),
// number, heading, text and three pills. The cards are scroll-linked —
// each sticks while the next scrolls over it (~1 viewport per card) and
// a progress line on the side fills with the section's scroll progress —
// timer-free, scroll-driven.
export function Why({ whyCards }: { whyCards: SiteData["whyCards"] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.7", "end 0.7"],
  });

  return (
    <section id="why" className="bg-[#2F2A26] scroll-mt-[120px]">
      <div className="mx-auto max-w-[1440px] px-5 py-24 md:px-10 md:py-28">
        <Reveal>
          <Eyebrow index="04" label="Why Scissor" dark />
        </Reveal>
        <ScrubHeading
          lines={["Four reasons", "tan:people stay."]}
          className="mt-6 text-[40px] font-extrabold leading-[1.08] tracking-tight text-[#F7F5F0] md:text-[56px]"
        />
        <Reveal delay={0.1}>
          <p className="mt-4 max-w-[640px] text-lg leading-relaxed text-[#C1B3A6]">
            Clients come for one great cut and stay for years. Here is what makes a chair at
            Scissor different.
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
            {whyCards.map((reason, i) => (
              <div key={reason.n} className="md:sticky md:top-[110px]" style={{ zIndex: i + 1 }}>
                <Reveal delay={0}>
                  <div className="mb-5 flex flex-col gap-8 rounded-[28px] border border-white/10 bg-[#3A342F] p-7 md:mb-8 md:flex-row md:items-start md:justify-between md:p-10">
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-[#92745B]">{reason.n} / 04</p>
                      <h3 className="mt-4 text-2xl font-bold text-[#F7F5F0] md:text-3xl">
                        {reason.title}
                      </h3>
                      <p className="mt-2 max-w-[520px] text-base leading-relaxed text-[#C1B3A6]">
                        {reason.line}
                      </p>
                      {reason.pills.length > 0 && (
                        <div className="mt-5 flex flex-wrap gap-2">
                          {reason.pills.map((pill) => (
                            <span
                              key={pill}
                              className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[12.5px] font-medium text-[#C1B3A6]"
                            >
                              {pill}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                    {reason.photo && (
                      <div className="relative aspect-[608/448] w-full shrink-0 overflow-hidden rounded-[20px] md:h-[448px] md:w-[608px]">
                        <Image
                          src={photo(reason.photo)}
                          alt={reason.title}
                          fill
                          sizes="(max-width: 768px) 100vw, 608px"
                          className="object-cover"
                        />
                      </div>
                    )}
                  </div>
                </Reveal>
              </div>
            ))}
          </div>
        </div>

        <Reveal delay={0.1}>
          <div className="mt-10">
            <Link
              href="/contact"
              className="btn-wipe btn-wipe-light flex h-[50px] w-fit items-center px-7 text-[15px] font-semibold"
            >
              Book a chair →
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
