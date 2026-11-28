"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  allServicesSubtotal,
  colour,
  colourSubtotal,
  cuts,
  cutsSubtotal,
  mostBooked,
} from "@/lib/data";
import type { Service } from "@/lib/data";
import { photo } from "@/lib/photos";
import { Eyebrow, Reveal } from "./motion/reveal";
import { ScrubHeading } from "./motion/scrub-heading";

// Service Menu (PUB-04): Cuts and Colour side by side so all 8 prices
// are visible at once, with subtotals and the $730 all-services strip.
// The combo note keeps both figures — $45 skin fade alone, $55 combo.
// Each card is its own accordion (ANIMATION-TIMINGS.md §8): the header
// toggles it, 0.45s height + opacity, ease-out, single-open across the
// two cards. Cuts starts open and Colour starts collapsed — the
// original's default — so the full menu is one tap away, never both open.
function PriceRow({ name, price, duration }: { name: string; price: number; duration: string }) {
  return (
    <li className="py-4">
      <div className="flex items-baseline gap-3">
        <span className="text-[17px] font-semibold text-[#1C1917]">{name}</span>
        <span className="flex-1 border-b border-dotted border-[#C1B3A6]" aria-hidden="true" />
        <span className="text-[17px] font-bold text-[#1C1917]">${price}</span>
      </div>
      <p className="mt-0.5 text-[13px] text-[#78716C]">{duration}</p>
    </li>
  );
}

// A collapsed card never renders blank: it shows a cover photo, the
// category chips (the original's own words — Fades / Crops / Long layers,
// Balayage / Gloss / Grey blending) and a summary line, with the photo
// growing to fill whatever height the grid gives the card. The open card
// shows the full price rows + Book button instead.
function ServiceCard({
  title,
  openHint,
  services,
  subtotalLabel,
  subtotal,
  bookLabel,
  preview,
  open,
  onToggle,
}: {
  title: string;
  openHint: string;
  services: Service[];
  subtotalLabel: string;
  subtotal: number;
  bookLabel: string;
  preview: { photo: string; chips: string[] };
  open: boolean;
  onToggle: () => void;
}) {
  const cheapest = Math.min(...services.map((s) => s.price));
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-[28px] border border-[#E7E0D6] bg-white">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-4 p-7 pb-0 text-left md:p-9 md:pb-0"
      >
        <span>
          <span className="block text-3xl font-bold text-[#1C1917]">{title}</span>
          <span className="mt-1 block text-sm text-[#A8A29E]">
            {open ? openHint : "Collapsed — tap to expand"}
          </span>
        </span>
        <span
          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-lg font-semibold transition-colors ${
            open ? "bg-[#111111] text-white" : "text-[#78716C]"
          }`}
        >
          {open ? "–" : "+"}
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
            <div className="px-7 pb-7 md:px-9 md:pb-9">
              <ul className="mt-4 divide-y divide-[#E7E0D6]/70">
                {services.map((s) => (
                  <PriceRow key={s.name} {...s} />
                ))}
              </ul>
              <p className="mt-4 text-[15px] font-semibold text-[#92745B]">
                {`${subtotalLabel} — $${subtotal}`}
              </p>
              <Link
                href="#booking"
                className="btn-wipe btn-wipe-dark mt-6 flex h-11 w-fit items-center rounded-full px-6 text-[15px] font-semibold"
              >
                {bookLabel} →
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      {!open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="flex flex-1 flex-col px-7 pb-7 md:px-9 md:pb-9"
        >
          <div className="relative mt-5 min-h-[180px] flex-1 overflow-hidden rounded-[20px]">
            <Image
              src={photo(preview.photo)}
              alt={`${title} — preview`}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {preview.chips.map((chip) => (
              <span
                key={chip}
                className="rounded-full border border-[#E7E0D6] bg-[#F7F5F0] px-3 py-1 text-[12.5px] font-medium text-[#78716C]"
              >
                {chip}
              </span>
            ))}
          </div>
          <p className="mt-3 text-[14px] font-semibold text-[#1C1917]">
            {`${services.length} services · from $${cheapest} · ${subtotalLabel} — $${subtotal}`}
          </p>
        </motion.div>
      )}
    </div>
  );
}

export function Services() {
  // Single-open: at most one card at a time, Cuts open by default.
  const [openCard, setOpenCard] = useState<"cuts" | "colour" | null>("cuts");
  const toggle = (card: "cuts" | "colour") => () =>
    setOpenCard((current) => (current === card ? null : card));

  return (
    <section id="services" className="bg-[#F7F5F0]">
      <div className="mx-auto max-w-[1440px] px-5 py-24 md:px-10 md:py-28">
        <Reveal>
          <Eyebrow index="03" label="Service menu" />
        </Reveal>
        <ScrubHeading
          lines={["One menu for every head", "tan:of hair."]}
          className="mt-6 text-[40px] font-extrabold leading-[1.08] tracking-tight md:text-[56px]"
        />
        <Reveal delay={0.1}>
          <p className="mt-4 max-w-[640px] text-lg text-[#78716C]">
            Prices by service, length and time — never by gender. Every cut starts with a
            consultation.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <Reveal>
            <ServiceCard
              title="Cuts"
              openHint="Expanded — tap to collapse"
              services={cuts}
              subtotalLabel="Cuts subtotal"
              subtotal={cutsSubtotal}
              bookLabel="Book this service"
              preview={{ photo: "p07-jonah", chips: ["Fades", "Crops", "Long layers"] }}
              open={openCard === "cuts"}
              onToggle={toggle("cuts")}
            />
          </Reveal>
          <Reveal delay={0.1}>
            <ServiceCard
              title="Colour"
              openHint="All four colour services"
              services={colour}
              subtotalLabel="Colour subtotal"
              subtotal={colourSubtotal}
              bookLabel="Book colour"
              preview={{ photo: "p10-look-01", chips: ["Balayage", "Gloss", "Grey blending"] }}
              open={openCard === "colour"}
              onToggle={toggle("colour")}
            />
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div className="mt-6 rounded-[24px] bg-[#2F2A26] px-7 py-6">
            <p className="text-lg font-bold text-[#F7F5F0]">
              {`All 8 services — $${allServicesSubtotal}`}
            </p>
            <p className="mt-1 text-sm text-[#C1B3A6]">
              Cuts ${cutsSubtotal} + Colour ${colourSubtotal} = ${allServicesSubtotal}
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <p className="mt-8 text-base font-semibold text-[#1C1917]">
            Most booked this week: {mostBooked.name}, {mostBooked.duration}, from $
            {mostBooked.priceFrom}
          </p>
          <p className="mt-2 max-w-[720px] text-sm leading-relaxed text-[#78716C]">
            Skin fade and beard is a combo — the $45 skin fade alone is a separate service.
            Both prices stand.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
