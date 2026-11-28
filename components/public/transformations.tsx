"use client";

import Link from "next/link";
import { useState } from "react";
import {
  defaultTransformationCase,
  defaultTransformationTab,
  transformationCases,
} from "@/lib/data";
import { Eyebrow, Reveal } from "./motion/reveal";
import { ScrubHeading } from "./motion/scrub-heading";
import { BeforeAfter } from "./motion/before-after";

// Transformations (PUB-06): Before/After drag slider + case tabs + case
// detail card. Board state kept as designed: the active tab reads
// "Brunette to soft blonde" while the case detail shows "From overgrown
// to sharp". Clicking a tab syncs tab and case.
export function Transformations() {
  const [activeTab, setActiveTab] = useState(defaultTransformationTab);
  const [activeCase, setActiveCase] = useState(defaultTransformationCase);
  const current = transformationCases[activeCase];

  function pick(i: number) {
    setActiveTab(i);
    setActiveCase(i);
  }

  return (
    <section id="transformations" className="bg-[#F7F5F0]">
      <div className="mx-auto max-w-[1440px] px-5 py-24 md:px-10 md:py-28">
        <Reveal>
          <Eyebrow index="05" label="Transformations" />
        </Reveal>
        <ScrubHeading
          lines={["Real results,", "tan:side by side."]}
          className="mt-6 text-[40px] font-extrabold leading-[1.08] tracking-tight md:text-[56px]"
        />
        <Reveal delay={0.1}>
          <p className="mt-4 max-w-[640px] text-lg text-[#78716C]">
            Drag the handle to compare before and after — real clients, real chairs.
          </p>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="mt-12">
            <BeforeAfter
              before={current.before}
              after={current.after}
              beforeAlt={`${current.title} — before`}
              afterAlt={`${current.title} — after`}
            />
          </div>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="mt-6 flex flex-wrap gap-3" role="tablist" aria-label="Transformation cases">
            {transformationCases.map((c, i) => (
              <button
                key={c.id}
                type="button"
                role="tab"
                aria-selected={activeTab === i}
                onClick={() => pick(i)}
                className={`h-11 rounded-full px-5 text-[15px] font-semibold transition-colors ${
                  activeTab === i
                    ? "bg-[#111111] text-white"
                    : "border border-[#E7E0D6] bg-white text-[#78716C] hover:text-[#1C1917]"
                }`}
              >
                {c.tab}
              </button>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.25}>
          <div className="mt-6 flex flex-col gap-6 rounded-[28px] border border-[#E7E0D6] bg-white p-7 sm:flex-row sm:items-center sm:justify-between md:p-9">
            <div>
              <h3 className="text-2xl font-bold text-[#1C1917] md:text-3xl">{current.title}</h3>
              <p className="mt-2 max-w-[560px] text-base leading-relaxed text-[#78716C]">
                {current.detail}
              </p>
              <p className="mt-3 text-[15px] font-semibold text-[#92745B]">
                {current.service} · {current.time} · Stylist: {current.stylist} ·{" "}
                {current.price}
              </p>
            </div>
            <Link
              href="#booking"
              className="btn-wipe btn-wipe-dark flex h-11 shrink-0 items-center rounded-full px-6 text-[15px] font-semibold"
            >
              Book this look →
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
