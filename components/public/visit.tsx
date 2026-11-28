"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll } from "framer-motion";
import { useRef } from "react";
import type { SiteData } from "@/lib/site-data";
import { photo } from "@/lib/photos";
import { Eyebrow, Reveal } from "./motion/reveal";
import { ScrubHeading } from "./motion/scrub-heading";

// Your Visit (research §1.07, dark; ANIMATION-TIMINGS.md §3/§10): four
// step cards, each with a photo on top (286×185), then the step number,
// name, text and duration. A progress line across the top of the steps
// fills with the section's scroll progress — scroll-linked, not
// timer-based.
export function Visit({ visitCards }: { visitCards: SiteData["visitCards"] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.8", "end 0.6"],
  });

  return (
    <section id="visit" className="bg-[#2F2A26] scroll-mt-[120px]">
      <div className="mx-auto max-w-[1440px] px-5 py-24 md:px-10 md:py-28">
        <Reveal>
          <Eyebrow index="07" label="Your visit" dark />
        </Reveal>
        <ScrubHeading
          lines={["From first hello", "tan:to the final mirror."]}
          className="mt-6 text-[40px] font-extrabold leading-[1.08] tracking-tight text-[#F7F5F0] md:text-[56px]"
        />
        <Reveal delay={0.1}>
          <p className="mt-4 max-w-[640px] text-lg leading-relaxed text-[#C1B3A6]">
            Four simple steps, no rush and no surprises. Here is how every visit to Scissor
            works.
          </p>
        </Reveal>

        <div ref={ref} className="relative mt-14">
          <div className="absolute left-0 right-0 top-0 hidden h-px bg-white/15 md:block" aria-hidden="true">
            <motion.div
              className="h-px origin-left bg-[#92745B]"
              style={{ scaleX: scrollYProgress, width: "100%" }}
            />
          </div>
          <div className="grid gap-5 pt-0 sm:grid-cols-2 md:pt-10 lg:grid-cols-4">
            {visitCards.map((step, i) => (
              <Reveal key={step.n} delay={i * 0.1}>
                <div className="h-full overflow-hidden rounded-[28px] border border-white/10 bg-[#3A342F]">
                  {step.photo && (
                    <div className="relative aspect-[286/185] w-full overflow-hidden">
                      <Image
                        src={photo(step.photo)}
                        alt={step.title}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 286px"
                        className="object-cover"
                      />
                    </div>
                  )}
                  <div className="p-7">
                    <p className="text-sm font-bold text-[#92745B]">{step.n} / 04</p>
                    <h3 className="mt-3 text-xl font-bold leading-snug text-[#F7F5F0]">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-[#C1B3A6]">
                      {step.line}
                    </p>
                    {step.duration && (
                      <p className="mt-3 text-[13px] font-semibold text-[#92745B]">
                        {step.duration}
                      </p>
                    )}
                  </div>
                </div>
              </Reveal>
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
