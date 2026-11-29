"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { photo } from "@/lib/photos";
import { Eyebrow } from "./motion/reveal";

// Shared hero for the sub-pages (measured live from the original 29 Nov
// 2026, 1920px, re-measured for pass #4): the original's overlay pattern.
// FULL-BLEED photo, no 16px cream frame — per Sir's call 29 Nov 17:03
// (homepage hero) + 30 Nov 00:22 (all pages). The original's container
// is 1888×1048 inset 16px, but its zoomed photo covers the full width,
// so full-bleed is what the eye sees. Square corners, ONE full-hero
// gradient overlay (measured computed style, pass #4 — the same on
// /services, /stylists, /about, /contact):
// linear-gradient(#1F1C19 0%, transparent 26%, transparent 34%, #1F1C19
// 92%). The top is solid dark fading out over ~272px, which is what
// keeps the white header legible over light photos (the old two-part
// overlay — h-40 black/50 top + 45% black/60 bottom — was far too weak:
// the nav links washed out over the light counter on /services). The
// bottom fades back to solid dark at 92%, behind the H1 + intro card.
export function PageHero({
  pill,
  lines,
  subline,
  intro,
  button,
  photoStem,
  photoAlt,
}: {
  pill?: { index: string; label: string } | string;
  lines: string[];
  subline?: string;
  intro: string;
  button?: { label: string; href: string };
  photoStem: string;
  photoAlt: string;
}) {
  const pillParts =
    typeof pill === "string" ? { index: "01", label: pill } : pill;

  return (
    <section className="bg-[#F7F5F0]">
      <div>
        <div className="relative h-[100vh] min-h-[560px] overflow-hidden bg-[#2F2A26]">
          <div className="absolute inset-0">
            <Image
              src={photo(photoStem)}
              alt={photoAlt}
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
            {/* One full-hero gradient, exactly the original's (see header
                comment): solid #1F1C19 at top fading to transparent at
                26%, clear 26–34%, back to solid at 92%. */}
            <div className="absolute inset-0 bg-[linear-gradient(rgb(31,28,25)_0%,rgba(0,0,0,0)_26%,rgba(0,0,0,0)_34%,rgb(31,28,25)_92%)]" />
          </div>

          <div className="absolute inset-x-0 bottom-0">
            <div className="mx-auto flex max-w-[1224px] flex-col gap-8 px-5 pb-12 md:flex-row md:items-end md:justify-between md:px-0">
              <div>
                {pillParts && (
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                  >
                    <Eyebrow index={pillParts.index} label={pillParts.label} dark />
                  </motion.div>
                )}
                <h1 className="mt-7 text-[48px] font-medium leading-[1] tracking-[-0.02em] md:text-[80px]">
                  {lines.map((line, li) => (
                    <span
                      key={line}
                      className={`block ${li === 0 ? "text-[#F7F5F0]" : "text-[#C9A98A]"}`}
                    >
                      {line.split(" ").map((word, wi) => (
                        <motion.span
                          key={`${li}-${word}`}
                          className="inline-block"
                          initial={{ opacity: 0, filter: "blur(8px)" }}
                          animate={{ opacity: 1, filter: "blur(0px)" }}
                          transition={{
                            duration: 0.7,
                            delay: 0.15 + (li * 3 + wi) * 0.07,
                            ease: "easeOut",
                          }}
                        >
                          {word}
                          {wi < line.split(" ").length - 1 ? " " : ""}
                        </motion.span>
                      ))}
                    </span>
                  ))}
                </h1>
                {subline && (
                  <motion.p
                    className="mt-4 text-lg font-medium text-[#F7F5F0]/90"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.5 }}
                  >
                    {subline}
                  </motion.p>
                )}
              </div>

              <motion.div
                className="w-full shrink-0 rounded-[2px] border border-white/10 bg-[rgba(245,238,230,0.12)] p-7 backdrop-blur-md md:w-[380px]"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.35, ease: "easeOut" }}
              >
                <p className="text-[18px] leading-[1.55] text-[#F7F5F0]">{intro}</p>
                {button && (
                  <div className="mt-6">
                    <Link
                      href={button.href}
                      className="btn-wipe btn-wipe-cream flex h-[50px] w-fit items-center px-10 text-[12px] font-semibold"
                    >
                      {button.label} →
                    </Link>
                  </div>
                )}
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
