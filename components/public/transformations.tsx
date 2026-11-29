"use client";

import { useState } from "react";
import type { SiteData } from "@/lib/site-data";
import { Eyebrow, Reveal } from "./motion/reveal";
import { ScrubHeading } from "./motion/scrub-heading";
import { BeforeAfter } from "./motion/before-after";

// Transformations (research §1.05): Before/After drag slider + numbered
// tabs + a details panel. ONE active index drives both the tab and the
// case — the default is the skin-fade case, the original's case 01, so
// the first tab and the first case agree.
//
// Layout: the case tabs sit ABOVE the slider ("Skin fade and beard 01"),
// then the frame (781×625) on the left and the details on the right —
// title, body, and the Service / Time in chair / Stylist lines (sentence
// case), then "Book this look" (tel:), outlined. The slider position
// PERSISTS across tabs — the original does not reset it — so the frame
// carries no key on the active case.
export function Transformations({
  transformations,
  eyebrowIndex = "05",
}: {
  transformations: SiteData["transformations"];
  // Homepage number; subpages pass their own.
  eyebrowIndex?: string;
}) {
  const [active, setActive] = useState(0);
  const current = transformations[active] ?? transformations[0];

  return (
    <section id="transformations" className="bg-[#F7F5F0] scroll-mt-[120px]">
      <div className="mx-auto max-w-[1240px] px-5 py-24 md:px-0 md:py-28">
        <Reveal>
          <Eyebrow index={eyebrowIndex} label="Transformations" />
        </Reveal>
        <ScrubHeading
          lines={["Real results,", "tan:side by side."]}
          className="mt-6 text-[40px] font-extrabold leading-[1.08] tracking-tight md:text-[56px]"
        />
        <Reveal delay={0.1}>
          <p className="mt-4 max-w-[640px] text-lg leading-relaxed text-[#78716C]">
            Drag the handle to compare. Every result comes from our own chairs, photographed in
            the studio on the day.
          </p>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="mt-12 flex flex-wrap gap-x-8 gap-y-3" role="tablist" aria-label="Transformation cases">
            {transformations.map((c, i) => (
              <button
                key={c.id}
                type="button"
                role="tab"
                aria-selected={active === i}
                aria-label={`Show photo ${i + 1}`}
                onClick={() => setActive(i)}
                className={`pb-1 text-[17px] font-semibold transition-colors ${
                  active === i
                    ? "border-b-2 border-[#302C28] text-[#302C28]"
                    : "text-[#6B635B] hover:text-[#302C28]"
                }`}
              >
                {c.tab}
                <sup className="ml-1 text-[12px] font-bold">0{i + 1}</sup>
              </button>
            ))}
          </div>
        </Reveal>

        <div className="mt-8 grid gap-10 lg:grid-cols-[781px_1fr] lg:gap-14">
          <Reveal delay={0.15}>
            <BeforeAfter
              before={current.before}
              after={current.after}
              beforeAlt={`${current.title} — before`}
              afterAlt={`${current.title} — after`}
            />
          </Reveal>

          <Reveal delay={0.2}>
            <div>
              <h3 className="text-2xl font-bold text-[#1C1917] md:text-3xl">
                {current.title}
              </h3>
              <p className="mt-3 max-w-[520px] text-base leading-relaxed text-[#78716C]">
                {current.detail}
              </p>

              <dl className="mt-8 space-y-4">
                <div>
                  <dt className="text-[13px] font-bold text-[#78716C]">Service</dt>
                  <dd className="mt-1 text-[16px] font-semibold text-[#1C1917]">
                    {current.service}
                  </dd>
                </div>
                <div>
                  <dt className="text-[13px] font-bold text-[#78716C]">Time in chair</dt>
                  <dd className="mt-1 text-[16px] font-semibold text-[#1C1917]">
                    {current.time}
                  </dd>
                </div>
                <div>
                  <dt className="text-[13px] font-bold text-[#78716C]">Stylist</dt>
                  <dd className="mt-1 text-[16px] font-semibold text-[#1C1917]">
                    {current.stylist}
                  </dd>
                </div>
              </dl>

              <a
                href="tel:+17185550147"
                className="mt-8 flex h-[50px] w-fit items-center rounded-[2px] border border-[#302C28] bg-transparent px-7 text-[15px] font-semibold text-[#302C28] transition-colors hover:bg-[#302C28] hover:text-[#F7F5F0]"
              >
                Book this look →
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
