"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { aboutServices, business } from "@/lib/data";
import { photo, studioPhoto } from "@/lib/photos";
import { Eyebrow, Reveal } from "./motion/reveal";
import { ScrubHeading } from "./motion/scrub-heading";

// About (PUB-03): studio intro, 4.9 badge, stats, and the service
// accordion — Curls expanded with photo, Fades / Colour / Beard / Kids
// as collapsed vertical-label cards. Single-open, 0.45s.
export function About() {
  const [open, setOpen] = useState(0);

  return (
    <section id="about" className="bg-[#F7F5F0]">
      <div className="mx-auto max-w-[1440px] px-5 py-24 md:px-10 md:py-28">
        <Reveal>
          <Eyebrow index="02" label="The studio" />
        </Reveal>
        <div className="mt-6 grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <ScrubHeading
              lines={[
                "Fades and finger waves,",
                "tan:beards and balayage.",
                "One studio, one standard.",
              ]}
              className="text-[40px] font-extrabold leading-[1.08] tracking-tight md:text-[56px]"
            />
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-[560px] text-lg leading-relaxed text-[#78716C]">
                Twelve stylists, one open floor. Every visit starts with a real consultation
                at the mirror — your texture, your lifestyle, the look you actually want.
              </p>
              <p className="mt-4 max-w-[560px] text-lg leading-relaxed text-[#78716C]">
                No rushed chairs, no guesswork. The price on the menu is the price you pay.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="mt-8 flex w-fit items-center gap-4 rounded-full border border-[#E7E0D6] bg-white px-6 py-3">
                <span className="text-2xl font-extrabold text-[#1C1917]">4.9</span>
                <span className="text-sm font-medium text-[#78716C]">980+ Google reviews</span>
              </div>
            </Reveal>
            <Reveal delay={0.3}>
              <div className="mt-10 grid grid-cols-3 gap-6">
                <div>
                  <p className="text-3xl font-extrabold text-[#1C1917]">12</p>
                  <p className="mt-1 text-sm text-[#78716C]">stylists on the floor</p>
                </div>
                <div>
                  <p className="text-3xl font-extrabold text-[#1C1917]">66 hrs</p>
                  <p className="mt-1 text-sm text-[#78716C]">open every week</p>
                </div>
                <div>
                  <p className="text-3xl font-extrabold text-[#1C1917]">4.9</p>
                  <p className="mt-1 text-sm text-[#78716C]">from 980+ reviews</p>
                </div>
              </div>
            </Reveal>
          </div>
          <Reveal delay={0.15} className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[28px]">
              <Image
                src={photo(studioPhoto.stem)}
                alt={studioPhoto.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>

        {/* Service accordion (PUB-03): Curls expanded wide + Fades /
            Colour / Beard / Kids as collapsed vertical-label cards on
            desktop; stacked rows on mobile (MOB-01). Single-open, 0.45s. */}
        <div className="mt-14 flex flex-col gap-4 md:mt-16 lg:h-[340px] lg:flex-row">
          {aboutServices.map((service, i) => {
            const isOpen = open === i;
            return (
              <div
                key={service.name}
                className={`overflow-hidden rounded-[24px] border border-[#E7E0D6] bg-white transition-all duration-500 ${
                  isOpen ? "lg:flex-[3]" : "lg:w-[88px] lg:flex-none"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpen(i)}
                  className={`flex w-full items-center justify-between px-6 py-5 text-left ${
                    isOpen ? "" : "lg:h-full lg:flex-col lg:justify-end lg:gap-4 lg:px-0 lg:py-6"
                  }`}
                  aria-expanded={isOpen}
                >
                  <span
                    className={`text-2xl font-bold text-[#1C1917] ${
                      isOpen ? "" : "lg:[writing-mode:vertical-rl] lg:rotate-180"
                    }`}
                  >
                    {service.name}
                  </span>
                  <span className="text-xl font-semibold text-[#78716C] lg:hidden">
                    {isOpen ? "–" : "+"}
                  </span>
                  {!isOpen && (
                    <span className="hidden text-sm text-[#A8A29E] lg:block">+</span>
                  )}
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.45, ease: "easeOut" }}
                    >
                      <div className="flex flex-col gap-5 px-6 pb-6 sm:flex-row sm:items-center">
                        <p className="max-w-[280px] text-base leading-relaxed text-[#78716C]">
                          {service.line}
                        </p>
                        <div className="relative aspect-[16/10] w-full flex-1 overflow-hidden rounded-[20px] sm:max-w-[320px]">
                          <Image
                            src={photo(service.photo)}
                            alt={`${service.name} at Scissor`}
                            fill
                            sizes="(max-width: 768px) 100vw, 320px"
                            className="object-cover"
                          />
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-10 flex flex-wrap items-center gap-6">
            <Link
              href="#stylists"
              className="btn-wipe btn-wipe-dark flex h-11 items-center rounded-full px-6 text-[15px] font-semibold"
            >
              Meet the stylists →
            </Link>
            <p className="text-sm text-[#78716C]">
              {business.hours} · {business.shortAddress}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
