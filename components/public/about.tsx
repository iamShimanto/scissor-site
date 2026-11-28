"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import { photo } from "@/lib/photos";
import type { SiteBusiness, SiteData } from "@/lib/site-data";
import { Eyebrow, Reveal } from "./motion/reveal";
import { ScrubHeading } from "./motion/scrub-heading";

// About — "The studio" (research §1.02, id #studio: the Studio nav link
// points here). H2 + the one stat line ("4.9 from 980+ Google reviews" —
// the ONLY stat on the original) + body + "Book a consultation" (tel:),
// then the 5-card photo accordion.
//
// Accordion (1240×600 row; collapsed 186 px, expanded 447 px — a 2.4:1
// ratio at our container width): full-bleed cover photos, the image IS
// the card. Collapsed cards show the number + the name written
// vertically (bottom-to-top), white over the photo, with a small tan
// square before the number. The expanded card shows the name
// horizontally, larger, bottom-left, with its tagline underneath, over a
// dark gradient. Default expanded is 03 Balayage. Single-open, 0.45 s.
// Hovering a collapsed card expands it; click/tap still works (touch
// devices have no hover) and keyboard focus opens it too. On mobile the
// accordion is a vertical list with ALL FIVE taglines visible at once.
export function About({
  business,
  aboutText,
  aboutServices,
}: {
  business: SiteBusiness;
  aboutText: string;
  aboutServices: SiteData["aboutServices"];
}) {
  const [open, setOpen] = useState(2);

  return (
    <section id="studio" className="bg-[#F7F5F0] scroll-mt-[120px]">
      <div className="mx-auto max-w-[1440px] px-5 py-24 md:px-10 md:py-28">
        <Reveal>
          <Eyebrow index="02" label="The studio" />
        </Reveal>
        <ScrubHeading
          lines={[
            "Fades and finger waves,",
            "tan:beards and balayage.",
            "One studio, one standard.",
            "and every head of hair treated with the same care.",
          ]}
          className="mt-6 text-[40px] font-extrabold leading-[1.08] tracking-tight md:text-[56px]"
        />
        <Reveal delay={0.1}>
          <p className="mt-6 max-w-[560px] text-lg leading-relaxed text-[#78716C]">
            {aboutText}
          </p>
          <p className="mt-4 text-lg font-semibold text-[#1C1917]">
            {business.rating} from {business.reviewCount} Google reviews
          </p>
        </Reveal>
        <Reveal delay={0.2}>
          <a
            href={`tel:+1${business.phone.replace(/[^0-9]/g, "")}`}
            className="btn-wipe btn-wipe-dark mt-8 flex h-[50px] w-fit items-center px-7 text-[15px] font-semibold"
          >
            Book a consultation →
          </a>
        </Reveal>

        {/* Service accordion */}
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
                    : "h-[220px] lg:h-full lg:flex-[1]"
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
                <span className="relative z-10 flex h-full flex-col justify-end p-5 lg:p-6">
                  <span className="flex items-center gap-2 text-[13px] font-semibold tracking-wider text-white/75">
                    <span aria-hidden className="inline-block h-2 w-2 bg-[#92745B]" />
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
                  {/* Mobile: every tagline is visible at once. */}
                  <span className="mt-2 block max-w-[420px] text-[15px] leading-relaxed text-white/90 lg:hidden">
                    {service.line}
                  </span>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.span
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.45, ease: "easeOut" }}
                        className="mt-2 hidden max-w-[420px] text-[15px] leading-relaxed text-white/90 lg:block"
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
      </div>
    </section>
  );
}
