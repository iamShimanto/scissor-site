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
// Layout: the frame (781×625) on the left, the details on the right —
// tabs at the top ("Skin fade and beard 01"), then the title, body, and
// the Service / Time in chair / Stylist lines, then "Book this look"
// (tel:). The slider position PERSISTS across tabs — the original does
// not reset it — so the frame carries no key on the active case.
export function Transformations({
  transformations,
}: {
  transformations: SiteData["transformations"];
}) {
  const [active, setActive] = useState(0);
  const current = transformations[active] ?? transformations[0];

  return (
    <section id="transformations" className="bg-[#F7F5F0] scroll-mt-[120px]">
      <div className="mx-auto max-w-[1440px] px-5 py-24 md:px-10 md:py-28">
        <Reveal>
          <Eyebrow index="05" label="Transformations" />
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

        <div className="mt-12 grid gap-10 lg:grid-cols-[781px_1fr] lg:gap-14">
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
              <div className="flex flex-wrap gap-x-8 gap-y-3" role="tablist" aria-label="Transformation cases">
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

              <h3 className="mt-8 text-2xl font-bold text-[#1C1917] md:text-3xl">
                {current.title}
              </h3>
              <p className="mt-3 max-w-[520px] text-base leading-relaxed text-[#78716C]">
                {current.detail}
              </p>

              <dl className="mt-8 space-y-4">
                <div>
                  <dt className="text-[13px] font-bold uppercase tracking-wide text-[#78716C]">
                    Service
                  </dt>
                  <dd className="mt-1 text-[16px] font-semibold text-[#1C1917]">
                    {current.service}
                  </dd>
                </div>
                <div>
                  <dt className="text-[13px] font-bold uppercase tracking-wide text-[#78716C]">
                    Time in chair
                  </dt>
                  <dd className="mt-1 text-[16px] font-semibold text-[#1C1917]">
                    {current.time}
                  </dd>
                </div>
                <div>
                  <dt className="text-[13px] font-bold uppercase tracking-wide text-[#78716C]">
                    Stylist
                  </dt>
                  <dd className="mt-1 text-[16px] font-semibold text-[#1C1917]">
                    {current.stylist}
                  </dd>
                </div>
              </dl>

              <a
                href="tel:+17185550147"
                className="btn-wipe btn-wipe-dark mt-8 flex h-[50px] w-fit items-center px-7 text-[15px] font-semibold"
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
