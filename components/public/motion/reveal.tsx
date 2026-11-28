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
export function Eyebrow({
  index,
  label,
  dark = false,
  pill = false,
}: {
  index: string;
  label: string;
  dark?: boolean;
  // The original's eyebrow is a pill: a 33×24 number box + label on a
  // rounded-2px chip. Dark sections get a translucent chip + cream box,
  // light sections a solid cream chip + dark box.
  pill?: boolean;
}) {
  if (pill) {
    return (
      <p
        className={`flex w-fit items-center gap-[10px] rounded-[2px] py-[4px] pl-[4px] pr-[14px] ${
          dark ? "bg-[rgba(245,238,230,0.12)]" : "bg-[#F7F5F0]"
        }`}
      >
        <span
          className={`flex h-[24px] w-[33px] items-center justify-center rounded-[2px] text-[13px] font-medium leading-[15.6px] tracking-[0.02em] ${
            dark ? "bg-[#F7F5F0] text-[#302C28]" : "bg-[#302C28] text-[#F7F5F0]"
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
  return (
    <p
      className={`flex items-center gap-3 text-xs font-bold tracking-wide ${
        dark ? "text-[#F7F5F0]" : "text-[#92745B]"
      }`}
    >
      <span>{index}</span>
      <span className={dark ? "text-[#C1B3A6]" : "text-[#78716C]"}>{label}</span>
    </p>
  );
}
