"use client";

import Image from "next/image";
import Link from "next/link";
import { photo } from "@/lib/photos";
import { Reveal } from "./motion/reveal";

// Shared hero for the sub-pages (research §2–§3): the same 1408×868
// photo panel as the homepage hero, inset 16 px from the viewport edges,
// with the page's H1 (all white, 112 px desktop / 54 px mobile), intro
// and button over it. The pill is rendered only where the original
// gives one (the legal pages: "01 — Legal"); the other pages' first H1
// line is their label.
export function PageHero({
  pill,
  lines,
  subline,
  intro,
  button,
  photoStem,
  photoAlt,
}: {
  pill?: string;
  lines: string[];
  subline?: string;
  intro: string;
  button?: { label: string; href: string };
  photoStem: string;
  photoAlt: string;
}) {
  return (
    <section className="bg-[#F7F5F0]">
      <div className="p-4">
        <div className="relative min-h-[560px] overflow-hidden rounded-[24px] bg-[#2F2A26] md:min-h-[868px]">
          <div className="absolute inset-0">
            <Image
              src={photo(photoStem)}
              alt={photoAlt}
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-[#2F2A26]/45" />
            <div className="absolute inset-x-0 top-0 h-32 bg-[#2F2A26]/50" />
          </div>

          <div className="relative mx-auto flex min-h-[560px] max-w-[1240px] flex-col justify-end px-5 pb-14 pt-36 md:min-h-[868px] md:px-5 md:pb-16">
            {pill && (
              <Reveal>
                <p className="w-fit rounded-full border border-white/40 px-4 py-1.5 text-[13px] font-semibold tracking-wide text-white">
                  {pill}
                </p>
              </Reveal>
            )}
            <Reveal delay={0.05}>
              <h1 className="mt-5 text-[54px] font-extrabold leading-[1.05] tracking-tight text-[#F7F5F0] md:text-[112px]">
                {lines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </h1>
            </Reveal>
            {subline && (
              <Reveal delay={0.08}>
                <p className="mt-4 text-lg font-semibold text-white/90">{subline}</p>
              </Reveal>
            )}
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-[640px] text-base leading-relaxed text-white md:text-lg">
                {intro}
              </p>
            </Reveal>
            {button && (
              <Reveal delay={0.15}>
                <div className="mt-9">
                  <Link
                    href={button.href}
                    className="btn-wipe btn-wipe-white flex h-[50px] w-fit items-center px-7 text-[15px] font-semibold"
                  >
                    {button.label} →
                  </Link>
                </div>
              </Reveal>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
