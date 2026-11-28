"use client";

import Link from "next/link";
import { motion, useScroll } from "framer-motion";
import { useRef } from "react";
import { business, visitSteps } from "@/lib/data";
import { Eyebrow, Reveal } from "./motion/reveal";

// Your Visit (PUB-08, dark): four step cards. A progress line across the
// top of the steps fills with the section's scroll progress
// (ANIMATION-TIMINGS.md §3/§10 — scroll-linked, not timer-based).
export function Visit() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.8", "end 0.6"],
  });

  return (
    <section id="visit" className="bg-[#2F2A26]">
      <div className="mx-auto max-w-[1440px] px-5 py-24 md:px-10 md:py-28">
        <Reveal>
          <Eyebrow index="07" label="Your visit" dark />
        </Reveal>
        <h2 className="mt-6 text-[40px] font-extrabold leading-[1.08] tracking-tight text-[#F7F5F0] md:text-[56px]">
          From first hello to the final mirror.
        </h2>
        <Reveal delay={0.1}>
          <p className="mt-4 text-lg text-[#C1B3A6]">
            Four steps, every visit — no surprises, no rushed chairs.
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
            {visitSteps.map((step, i) => (
              <Reveal key={step.n} delay={i * 0.1}>
                <div className="h-full rounded-[28px] border border-white/10 bg-[#3A342F] p-7">
                  <p className="text-[40px] font-extrabold leading-none text-[#92745B]">
                    {step.n}
                  </p>
                  <h3 className="mt-5 text-xl font-bold leading-snug text-[#F7F5F0]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-[#C1B3A6]">{step.line}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={0.1}>
          <p className="mt-12 text-[15px] font-medium text-[#C1B3A6]">
            {`${business.hoursShort} · ${business.shortAddress}`}
          </p>
          <Link
            href="#booking"
            className="btn-wipe btn-wipe-light mt-6 flex h-12 w-fit items-center rounded-full px-7 text-[15px] font-semibold"
          >
            Book your visit →
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
