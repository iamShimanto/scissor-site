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
// accordion. Measured from the live original (1440px): the row is 600px
// tall and every card is a full-bleed COVER photo — the image IS the
// card, edge-to-edge, with the number + title overlaid on it (collapsed
// 186px wide, expanded 447px, 12px gaps). Ours keeps the same 2.4:1
// expanded:collapsed ratio at our container width. Single-open, 0.45s.
// Hovering a collapsed card expands it; click/tap still works (touch
// devices have no hover) and keyboard focus opens it too.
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

        {/* Service accordion (PUB-03): photo cards, Curls open by default.
            Desktop: 600px row, collapsed cards narrow with a vertical
            white title over the photo, expanded card wide with title +
            line overlaid at the bottom. Mobile: stacked rows, tap to open. */}
        <div className="mt-14 flex flex-col gap-4 md:mt-16 lg:h-[600px] lg:flex-row lg:gap-3">
          {aboutServices.map((service, i) => {
            const isOpen = open === i;
            return (
              <button
                key={service.name}
                type="button"
                onMouseEnter={() => setOpen(i)}
                onClick={() => setOpen(i)}
                onFocus={() => setOpen(i)}
                aria-expanded={isOpen}
                aria-label={`${isOpen ? "Collapse" : "Expand"} ${service.name}`}
                className={`relative block w-full overflow-hidden rounded-[24px] bg-[#2F2A26] text-left transition-all duration-[450ms] ease-out ${
                  isOpen
                    ? "h-[320px] lg:h-full lg:flex-[2.4]"
                    : "h-[84px] lg:h-full lg:flex-[1]"
                }`}
              >
                {/* Cover photo — the card background, edge-to-edge. */}
                <Image
                  src={photo(service.photo)}
                  alt={`${service.name} at Scissor`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover"
                />
                {/* Bottom scrim so the overlaid text stays readable. */}
                <span
                  aria-hidden
                  className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/10"
                />
                {/* Mobile +/- hint (desktop has hover, so it stays clean). */}
                <span
                  aria-hidden
                  className="absolute right-5 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-lg font-semibold text-white lg:hidden"
                >
                  {isOpen ? "–" : "+"}
                </span>
                <span className="relative z-10 flex h-full flex-col justify-end p-5 lg:p-6">
                  <span className="text-[13px] font-semibold tracking-wider text-white/75">
                    {`0${i + 1}`}
                  </span>
                  <span
                    className={`mt-1 font-bold text-white ${
                      isOpen
                        ? "text-[26px] leading-tight lg:text-[30px]"
                        : "text-[22px] leading-tight lg:[writing-mode:vertical-rl] lg:rotate-180 lg:text-[26px]"
                    }`}
                  >
                    {service.name}
                  </span>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.span
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.45, ease: "easeOut" }}
                        className="mt-2 block max-w-[420px] text-[15px] leading-relaxed text-white/90"
                      >
                        {service.line}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </span>
              </button>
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
