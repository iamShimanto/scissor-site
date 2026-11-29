"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { photo } from "@/lib/photos";
import { Eyebrow } from "./motion/reveal";

// Shared hero for the sub-pages (measured live from the original 29 Nov
// 2026, 1920px): the original's overlay pattern. A full-bleed photo in a
// 16px cream frame (1888×1048 at 1920×1080), square corners, dark bottom
// gradient. Bottom-left: a glass pill ("01 About Scissor" — number box +
// label on rgba(245,238,230,0.12), radius 2px, 32px tall) and the H1 at
// 80px — line 1 cream #F7F5F0, line 2 tan #C9A98A — whose words blur in on
// load. Bottom-right: the intro + button in a translucent dark card
// (380px wide, same glass bg, radius 2px, backdrop blur). The pill prop
// takes { index, label }; a plain string is read as the label with index
// "01" (the stylist-detail pages pass "Stylists").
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
      <div className="p-4">
        <div className="relative h-[calc(100vh-32px)] min-h-[560px] overflow-hidden bg-[#2F2A26]">
          <div className="absolute inset-0">
            <Image
              src={photo(photoStem)}
              alt={photoAlt}
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
            <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black/50 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 h-[45%] bg-gradient-to-t from-black/60 to-transparent" />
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
