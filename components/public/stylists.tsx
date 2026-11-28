"use client";

import Image from "next/image";
import Link from "next/link";
import { photo } from "@/lib/photos";
import type { SiteData } from "@/lib/site-data";
import { Eyebrow, Reveal } from "./motion/reveal";
import { ScrubHeading } from "./motion/scrub-heading";

// Stylists (research §1.06): four cards, no booking counts anywhere.
//
// Homepage ("home", the default): a staggered 2-column grid — Priya and
// Ava on the first row, Jonah and Marcus on the second, with the right
// column sitting 140 px lower. Portraits 345×460. Cards link to the
// stylist's detail page; the section button is "Book with a stylist"
// (tel:).
//
// The /stylists page ("list"): the same four in a straight row of 4,
// portraits 292×389, all at the same height — the page supplies its own
// heading, so this variant renders the grid only.
export function Stylists({
  stylists,
  variant = "home",
  eyebrowIndex = "06",
  cols = 4,
}: {
  stylists: SiteData["stylists"];
  variant?: "home" | "list";
  eyebrowIndex?: string;
  cols?: 3 | 4;
}) {
  // Homepage display order: Priya, Ava / Jonah, Marcus. The seed order
  // is Priya, Jonah, Ava, Marcus (the /stylists order), so Ava moves up
  // one slot on the homepage.
  const homeOrder =
    variant === "home"
      ? [stylists[0], stylists[2], stylists[1], stylists[3]].filter(Boolean)
      : stylists;

  const grid = (
    <div
      className={
        variant === "home"
          ? "mt-12 grid gap-6 sm:grid-cols-2 lg:gap-8"
          : `mt-12 grid gap-6 sm:grid-cols-2 ${cols === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4"}`
      }
    >
      {homeOrder.map((stylist, i) => (
        <Reveal key={stylist.name} delay={i * 0.1}>
          <Link
            href={`/stylists/${stylist.slug}`}
            className={`block overflow-hidden rounded-[28px] border border-[#E7E0D6] bg-white ${
              variant === "home" && i % 2 === 1 ? "lg:mt-[140px]" : ""
            }`}
          >
            <div className="relative aspect-[3/4] overflow-hidden">
              <Image
                src={photo(stylist.photo)}
                alt={`${stylist.name} — ${stylist.role} at Scissor`}
                fill
                sizes={
                  variant === "home"
                    ? "(max-width: 640px) 100vw, 50vw"
                    : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                }
                className="object-cover"
              />
            </div>
            <div className="p-6">
              <p className="text-sm font-medium text-[#92745B]">{stylist.role}</p>
              <h3 className="mt-1 text-xl font-bold text-[#1C1917]">{stylist.name}</h3>
              <p className="mt-1 text-sm text-[#78716C]">{stylist.specialty}</p>
            </div>
          </Link>
        </Reveal>
      ))}
    </div>
  );

  if (variant === "list") return <>{grid}</>;

  return (
    <section id="stylists" className="bg-[#F7F5F0] scroll-mt-[120px]">
      <div className="mx-auto max-w-[1440px] px-5 py-24 md:px-10 md:py-28">
        <Reveal>
          <Eyebrow index={eyebrowIndex} label="Meet the stylists" />
        </Reveal>
        <ScrubHeading
          lines={["The hands behind", "tan:every chair."]}
          className="mt-6 text-[40px] font-extrabold leading-[1.08] tracking-tight md:text-[56px]"
        />
        <Reveal delay={0.1}>
          <p className="mt-4 max-w-[640px] text-lg leading-relaxed text-[#78716C]">
            Barbers and colourists who train together and share one floor. Book the person, not
            just the service.
          </p>
        </Reveal>

        {grid}

        <Reveal delay={0.1}>
          <div className="mt-12">
            <a
              href="tel:+17185550147"
              className="btn-wipe btn-wipe-dark flex h-[50px] w-fit items-center px-7 text-[15px] font-semibold"
            >
              Book with a stylist →
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
