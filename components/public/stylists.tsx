"use client";

import Image from "next/image";
import Link from "next/link";
import { photo } from "@/lib/photos";
import type { SiteData } from "@/lib/site-data";
import { Eyebrow, Reveal } from "./motion/reveal";
import { ScrubHeading } from "./motion/scrub-heading";

// Stylists (measured live from the original 29 Nov 2026, 1920px): four
// cards, no booking counts anywhere.
//
// Homepage ("home", the default): a staggered 2-column layout — the header
// (pill + heading + intro + dark "Book with a stylist" button, bg #302C28)
// sits LEFT, and the cards sit beside it in two columns: Priya / Jonah on
// the left, Ava / Marcus on the right, the right column exactly 140px
// lower. Cards are 345×537 (photo 345×460), with no white box, border or
// rounding — the photo is square on cream, the role is a white pill badge
// on the photo's top-left corner, the name sits 26px below the photo and
// the specialty under it in grey. Homepage order is the seed order:
// Priya, Jonah, Ava, Marcus.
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
  if (variant === "list") {
    return (
      <div
        className={`mt-12 grid gap-6 sm:grid-cols-2 ${cols === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4"}`}
      >
        {stylists.map((stylist, i) => (
          <Reveal key={stylist.name} delay={i * 0.1}>
            <StylistCard stylist={stylist} />
          </Reveal>
        ))}
      </div>
    );
  }

  // Two flex columns so the right one can sit 140px lower; on mobile the
  // columns stack, on small screens they sit side by side without the drop.
  const left = stylists.slice(0, 2);
  const right = stylists.slice(2, 4);

  return (
    <section id="stylists" className="bg-[#F7F5F0] scroll-mt-[120px]">
      <div className="mx-auto max-w-[1240px] px-5 py-24 md:px-0 md:py-[140px]">
        <div className="flex flex-col gap-12 lg:flex-row lg:gap-[80px]">
          {/* Left column: STICKY at top 120px — measured live from the original
          30 Nov 10:31 (position: sticky, top: 120px; it stays pinned while
          the cards scroll, then releases at the section end), and Sir asked
          for it the same morning. lg:self-start is required: without it the
          flex row stretches the column to full height and sticky has no
          room to travel. lg-only so mobile/tablet stacking is untouched. */}
      <div className="lg:sticky lg:top-[120px] lg:w-[446px] lg:shrink-0 lg:self-start">
            <Reveal>
              <Eyebrow index={eyebrowIndex} label="Meet the stylists" />
            </Reveal>
            <ScrubHeading
              lines={["The hands behind", "tan:every chair."]}
              className="mt-6 text-[40px] font-extrabold leading-[1.08] tracking-tight md:text-[64px] md:leading-[1.02]"
            />
            <Reveal delay={0.1}>
              <p className="mt-5 max-w-[420px] text-lg leading-relaxed text-[#78716C]">
                Barbers and colourists who train together and share one floor. Book the
                person, not just the service.
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="mt-9">
                <a
                  href="tel:+17185550147"
                  className="flex h-[50px] w-fit items-center rounded-[2px] bg-[#302C28] px-7 text-[15px] font-semibold text-[#F7F5F0] transition-colors hover:bg-[#1F1C19]"
                >
                  Book with a stylist →
                </a>
              </div>
            </Reveal>
          </div>

          <div className="flex flex-col gap-6 sm:grid sm:grid-cols-2 lg:mt-0 lg:flex lg:flex-1 lg:flex-row lg:gap-6">
            <div className="flex flex-col gap-6 lg:min-w-0 lg:flex-1 lg:gap-[56px]">
              {left.map((stylist, i) => (
                <Reveal key={stylist.name} delay={i * 0.1}>
                  <StylistCard stylist={stylist} />
                </Reveal>
              ))}
            </div>
            <div className="flex flex-col gap-6 lg:mt-[140px] lg:min-w-0 lg:flex-1 lg:gap-[56px]">
              {right.map((stylist, i) => (
                <Reveal key={stylist.name} delay={0.15 + i * 0.1}>
                  <StylistCard stylist={stylist} />
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// One card, shared by both variants: square photo on cream, role as a
// white pill badge on the photo (16px in from the top-left corner), name
// 26px below the photo, specialty in grey. No card box, border or rounding.
function StylistCard({ stylist }: { stylist: SiteData["stylists"][number] }) {
  return (
    <Link href={`/stylists/${stylist.slug}`} className="block">
      <div className="relative aspect-[345/460] w-full overflow-hidden">
        <Image
          src={photo(stylist.photo)}
          alt={`${stylist.name} — ${stylist.role} at Scissor`}
          fill
          sizes="(max-width: 640px) 100vw, 345px"
          className="object-cover"
        />
        <span className="absolute left-4 top-4 flex h-8 items-center rounded-[2px] bg-[#F7F5F0] px-3 text-[13px] font-medium leading-[15.6px] text-[#302C28]">
          {stylist.role}
        </span>
      </div>
      <h3 className="mt-[26px] text-[24px] font-semibold leading-[1.2] tracking-tight text-[#1C1917]">
        {stylist.name}
      </h3>
      <p className="mt-1 text-[15px] leading-relaxed text-[#78716C]">{stylist.specialty}</p>
    </Link>
  );
}
