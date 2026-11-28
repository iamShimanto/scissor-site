"use client";

import Image from "next/image";
import Link from "next/link";
import { stylists } from "@/lib/data";
import { photo } from "@/lib/photos";
import { Eyebrow, Reveal } from "./motion/reveal";
import { ScrubHeading } from "./motion/scrub-heading";

// Stylists (PUB-07): four cards, Jonah and Marcus offset lower — the
// board's parallax offset, done with a plain responsive margin so it
// holds still until scroll reveals it.
export function Stylists() {
  return (
    <section id="stylists" className="bg-[#F7F5F0]">
      <div className="mx-auto max-w-[1440px] px-5 py-24 md:px-10 md:py-28">
        <Reveal>
          <Eyebrow index="06" label="Meet the stylists" />
        </Reveal>
        <ScrubHeading
          lines={["The hands behind", "tan:every chair."]}
          className="mt-6 text-[40px] font-extrabold leading-[1.08] tracking-tight md:text-[56px]"
        />
        <Reveal delay={0.1}>
          <p className="mt-4 text-lg text-[#78716C]">
            Twelve stylists on the floor — these four take the most bookings.
          </p>
        </Reveal>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stylists.map((stylist, i) => (
            <Reveal key={stylist.name} delay={i * 0.1} className={i % 2 === 1 ? "lg:mt-12" : ""}>
              <div className="overflow-hidden rounded-[28px] border border-[#E7E0D6] bg-white">
                <div className="relative aspect-[4/5] overflow-hidden">
                  <Image
                    src={photo(stylist.photo)}
                    alt={`${stylist.name} — ${stylist.role} at Scissor`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-[#1C1917]">{stylist.name}</h3>
                  <p className="mt-1 text-sm font-medium text-[#92745B]">
                    {stylist.role} · {stylist.specialty}
                  </p>
                  <p className="mt-2 text-sm text-[#78716C]">
                    {stylist.bookingsToday} bookings today
                  </p>
                  <Link
                    href="#booking"
                    className="btn-wipe btn-wipe-outline mt-5 flex h-11 items-center justify-center rounded-full text-[15px] font-semibold"
                  >
                    Book with {stylist.name.split(" ")[0]} →
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-12 flex flex-col items-start justify-between gap-5 md:flex-row md:items-center">
            <p className="text-[13px] text-[#78716C]">
              All twelve stylists work one open floor — walk-ins welcome Tue–Sun, 9 am to 8 pm.
            </p>
            <Link
              href="#booking"
              className="btn-wipe btn-wipe-dark flex h-12 shrink-0 items-center rounded-full px-7 text-[15px] font-semibold"
            >
              See all stylists →
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
