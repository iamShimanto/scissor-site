"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import type { SiteBusiness, SiteData } from "@/lib/site-data";
import { Eyebrow, Reveal } from "./motion/reveal";
import { ScrubHeading } from "./motion/scrub-heading";

// FAQ (research §1.10): single-open accordion, Q1 open by default,
// 0.45 s height + opacity, + turns into a dark – when open. Clicking the
// open question closes it again (can-close-all). "Call the studio" sits
// just below the heading and intro, BEFORE the questions. The open
// question is local state only — it is not synced to the URL.
export function Faq({
  business,
  faqs,
  eyebrowIndex = "10",
}: {
  business: SiteBusiness;
  faqs: SiteData["faqs"];
  // Homepage number; subpages pass their own (e.g. /services passes "05").
  eyebrowIndex?: string;
}) {
  const [open, setOpen] = useState<string>(faqs[0].id);

  const toggle = (faqId: string) => () => {
    setOpen((current) => (current === faqId ? "" : faqId));
  };

  return (
    <section id="faq" className="bg-[#F7F5F0] scroll-mt-[120px]">
      <div className="mx-auto max-w-[1240px] px-5 py-24 md:px-0 md:py-28">
        <Reveal>
          <Eyebrow index={eyebrowIndex} label="FAQ" />
        </Reveal>
        <ScrubHeading
          lines={["Questions,", "tan:answered."]}
          className="mt-6 text-[40px] font-extrabold leading-[1.08] tracking-tight md:text-[56px]"
        />
        <Reveal delay={0.1}>
          <p className="mt-4 max-w-[640px] text-lg leading-relaxed text-[#78716C]">
            Cannot find what you are looking for? Call the studio and we will happily help.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-8">
            <a
              href={`tel:+1${business.phone.replace(/[^0-9]/g, "")}`}
              className="btn-wipe btn-wipe-dark flex h-[50px] w-fit items-center px-7 text-[15px] font-semibold"
            >
              Call the studio →
            </a>
          </div>
        </Reveal>

        <div className="mt-10 space-y-4">
          {faqs.map((faq, i) => {
            const isOpen = open === faq.id;
            return (
              <Reveal key={faq.id} delay={i * 0.05}>
                <div
                  id={faq.id}
                  className="overflow-hidden rounded-[24px] border border-[#E7E0D6] bg-white"
                >
                  <button
                    type="button"
                    onClick={toggle(faq.id)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                    aria-expanded={isOpen}
                    aria-label="Show or hide answer"
                  >
                    <span className="text-base font-bold text-[#1C1917] md:text-lg">
                      {faq.question}
                    </span>
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-lg font-semibold transition-colors ${
                        isOpen ? "bg-[#111111] text-white" : "text-[#78716C]"
                      }`}
                    >
                      {isOpen ? "–" : "+"}
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.45, ease: "easeOut" }}
                      >
                        <p className="px-6 pb-6 text-base leading-relaxed text-[#78716C]">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
