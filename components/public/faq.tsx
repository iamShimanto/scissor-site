"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { useEffect, useState } from "react";
import { business, faqs } from "@/lib/data";
import { Eyebrow, Reveal } from "./motion/reveal";
import { ScrubHeading } from "./motion/scrub-heading";

// FAQ (PUB-11): single-open accordion, first question open by default
// (ANIMATION-TIMINGS.md §8), 0.45s height + opacity, + turns into a
// dark – when open. ?open-question=qN opens that question instead.
// NOTE: the board shows q2 expanded; the timings + task spec say first
// open — first open wins, q2 is one click (or ?open-question=q2) away.
export function Faq() {
  const [open, setOpen] = useState<string>(faqs[0].id);

  // ?open-question=qN applies after mount, so the accordion still renders
  // in the static HTML (useSearchParams would force the whole section
  // behind a Suspense fallback and out of the prerender). The effect is
  // intentional: the query string is a client-only read.
  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get("open-question");
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (requested && faqs.some((f) => f.id === requested)) setOpen(requested);
  }, []);

  return (
    <section id="faq" className="bg-[#F7F5F0]">
      <div className="mx-auto max-w-[1440px] px-5 py-24 md:px-10 md:py-28">
        <Reveal>
          <Eyebrow index="10" label="FAQ" />
        </Reveal>
        <ScrubHeading
          lines={["Questions,", "tan:answered."]}
          className="mt-6 text-[40px] font-extrabold leading-[1.08] tracking-tight md:text-[56px]"
        />
        <Reveal delay={0.1}>
          <p className="mt-4 text-lg text-[#78716C]">Six questions every first-timer asks.</p>
        </Reveal>

        <div className="mt-12 space-y-4">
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
                    onClick={() => setOpen(isOpen ? "" : faq.id)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                    aria-expanded={isOpen}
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

        <Reveal delay={0.1}>
          <p className="mt-10 text-base text-[#78716C]">
            Cannot find what you are looking for? Call the studio — {business.phone}.
          </p>
          <Link
            href={`tel:${business.phone.replace(/[^0-9]/g, "")}`}
            className="btn-wipe btn-wipe-dark mt-5 flex h-11 w-fit items-center rounded-full px-6 text-[15px] font-semibold"
          >
            Call the studio →
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
