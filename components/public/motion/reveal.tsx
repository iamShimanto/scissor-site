"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

// Scroll reveal used across the public page (ANIMATION-TIMINGS.md §3):
// fade + 24px rise, 0.7s, siblings staggered 0.1s via the `delay` prop.
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

// Numbered eyebrow chip, as drawn on every board: "03 · Service menu".
// The original's eyebrow is always a pill: a number box + label on a
// rounded-2px chip — the number is 12px, the label 13px, the gap 10px,
// the chip padding 4px 14px 4px 4px. Dark sections get a translucent chip
// + cream box, light sections a solid cream chip + dark box. Measured live
// 29 Nov 2026: the dark box is 29px wide, the light box 33px.
export function Eyebrow({
  index,
  label,
  dark = false,
}: {
  index: string;
  label: string;
  dark?: boolean;
}) {
  return (
    <p
      className={`flex w-fit items-center gap-[10px] rounded-[2px] py-[4px] pl-[4px] pr-[14px] ${
        dark ? "bg-[rgba(245,238,230,0.12)]" : "bg-[#F7F5F0]"
      }`}
    >
      <span
        className={`flex h-[24px] items-center justify-center rounded-[2px] text-[12px] font-medium leading-[15.6px] tracking-[0.02em] ${
          dark
            ? "w-[29px] bg-[#F7F5F0] text-[#302C28]"
            : "w-[33px] bg-[#302C28] text-[#F7F5F0]"
        }`}
      >
        {index}
      </span>
      <span
        className={`text-[13px] font-medium leading-[15.6px] tracking-[0.02em] ${
          dark ? "text-[#F7F5F0]" : "text-[#302C28]"
        }`}
      >
        {label}
      </span>
    </p>
  );
}
