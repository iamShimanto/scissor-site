"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";
import { serviceCategoryMeta, type Service } from "@/lib/data";
import { taka } from "@/lib/money";
import type { SiteData } from "@/lib/site-data";
import { photo } from "@/lib/photos";
import { Eyebrow, Reveal } from "./motion/reveal";
import { ScrubHeading } from "./motion/scrub-heading";

// Service Menu (research §1.03, id #services): four categories in a
// single-open accordion, Cuts open by default.
//
// Collapsed state, exactly as the original: a 1240×156 px header row
// ONLY — small number at the left, the category name in large tan type,
// tag pills as small cream pills, and a 56×56 dark toggle square at the
// right. No cover photo, no summary text, no prices, no subtotal.
//
// Open state: the same header row, then the cover photo on the left
// (502×440) and on the right the category intro, one row per service
// (name left, "from ৳X" right-aligned, duration smaller muted under the
// price, description under the name), hairline dividers, and a dark
// "Book this service →" button at the bottom (tel:). 0.45 s, ease-out.
//
// Deep link: ?open-service=s1..s4. Clicking a category sets the param;
// clicking Cuts (the default) clears it.
type CategoryKey = "cuts" | "colour" | "grooming" | "care";

const CATEGORY_ORDER: { key: CategoryKey; id: string; title: string; index: string }[] = [
  { key: "cuts", id: "s1", title: "Cuts", index: "01" },
  { key: "colour", id: "s2", title: "Colour", index: "02" },
  { key: "grooming", id: "s3", title: "Grooming", index: "03" },
  { key: "care", id: "s4", title: "Care", index: "04" },
];

const PARAM_TO_KEY: Record<string, CategoryKey> = {
  s1: "cuts",
  s2: "colour",
  s3: "grooming",
  s4: "care",
};

function PriceRow({ name, price, duration, description }: Service) {
  return (
    <li className="py-5">
      <div className="flex items-start justify-between gap-6">
        <div>
          <p className="text-[17px] font-semibold text-[#1C1917]">{name}</p>
          {description && (
            <p className="mt-1 max-w-[420px] text-[14px] leading-relaxed text-[#78716C]">
              {description}
            </p>
          )}
        </div>
        <div className="shrink-0 text-right">
          <p className="text-[17px] font-bold text-[#1C1917]">from {taka(price)}</p>
          <p className="mt-0.5 text-[13px] text-[#78716C]">{duration}</p>
        </div>
      </div>
    </li>
  );
}

function ServiceCategory({
  entry,
  services,
  open,
  onToggle,
}: {
  entry: (typeof CATEGORY_ORDER)[number];
  services: Service[];
  open: boolean;
  onToggle: () => void;
}) {
  const meta = serviceCategoryMeta[entry.title] ?? { chips: [], photo: "cov-cuts.webp", intro: "" };
  return (
    <div className="border-b border-[#E7E0D6]">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        aria-label="Show or hide service details"
        className="flex h-[156px] w-full items-center gap-6 text-left md:gap-10"
      >
        <span className="w-10 shrink-0 text-[15px] font-semibold text-[#78716C]">
          {entry.index}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-[32px] font-bold leading-tight text-[#92745B] md:text-[36px]">
            {entry.title}
          </span>
          {meta.chips.length > 0 && (
            <span className="mt-2 flex flex-wrap gap-2">
              {meta.chips.map((chip) => (
                <span
                  key={chip}
                  className="rounded-full border border-[#E7E0D6] bg-white px-3 py-1 text-[13px] font-medium text-[#78716C]"
                >
                  {chip}
                </span>
              ))}
            </span>
          )}
        </span>
        <span
          aria-hidden
          className="flex h-14 w-14 shrink-0 items-center justify-center rounded-[2px] bg-[#2F2A26] text-2xl font-semibold text-white"
        >
          {open ? "−" : "+"}
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="overflow-hidden"
          >
            <div className="grid gap-8 pb-12 md:grid-cols-[502px_1fr] md:gap-12">
              <div className="relative aspect-[502/440] w-full max-w-[502px] overflow-hidden rounded-[20px]">
                <Image
                  src={photo(meta.photo)}
                  alt={`${entry.title} at Scissor`}
                  fill
                  sizes="502px"
                  className="object-cover"
                />
              </div>
              <div>
                {meta.intro && (
                  <p className="text-[16px] leading-relaxed text-[#78716C]">{meta.intro}</p>
                )}
                <ul className="mt-2 divide-y divide-[#E7E0D6]">
                  {services.map((s) => (
                    <PriceRow key={s.name} {...s} />
                  ))}
                </ul>
                <a
                  href="tel:+17185550147"
                  className="btn-wipe btn-wipe-dark mt-6 flex h-[50px] w-fit items-center px-7 text-[15px] font-semibold"
                >
                  Book this service →
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function Services({ services }: { services: SiteData["services"] }) {
  // Single-open: at most one category at a time, Cuts open by default.
  const [openCard, setOpenCard] = useState<CategoryKey>("cuts");

  // Honour a ?open-service=s1..s4 deep link on load. Read after mount so
  // the menu still renders in the static HTML — the query string is a
  // client-only read. The effect is intentional.
  useEffect(() => {
    const param = new URLSearchParams(window.location.search).get("open-service");
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (param && PARAM_TO_KEY[param]) setOpenCard(PARAM_TO_KEY[param]);
  }, []);

  const toggle = (entry: (typeof CATEGORY_ORDER)[number]) => () => {
    setOpenCard((current) => {
      const next = current === entry.key ? "cuts" : entry.key;
      // Clicking Cuts clears the param (it is the default); any other
      // category sets it.
      const url = new URL(window.location.href);
      if (next === "cuts") url.searchParams.delete("open-service");
      else url.searchParams.set("open-service", entry.id);
      window.history.replaceState(null, "", url);
      return next;
    });
  };

  return (
    <section id="services" className="bg-[#F7F5F0] scroll-mt-[120px]">
      <div className="mx-auto max-w-[1440px] px-5 py-24 md:px-10 md:py-28">
        <Reveal>
          <Eyebrow index="03" label="Service menu" />
        </Reveal>
        <ScrubHeading
          lines={["One menu for every head", "tan:of hair."]}
          className="mt-6 text-[40px] font-extrabold leading-[1.08] tracking-tight md:text-[56px]"
        />
        <Reveal delay={0.1}>
          <p className="mt-4 max-w-[640px] text-lg leading-relaxed text-[#78716C]">
            Prices start from the time your service takes. Your stylist confirms the final
            price at consultation, before a single snip.
          </p>
        </Reveal>

        <div className="mt-12">
          {CATEGORY_ORDER.filter((entry) => services[entry.key].length > 0).map((entry) => (
            <ServiceCategory
              key={entry.key}
              entry={entry}
              services={services[entry.key]}
              open={openCard === entry.key}
              onToggle={toggle(entry)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
