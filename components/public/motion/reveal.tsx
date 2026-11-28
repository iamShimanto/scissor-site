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
}: {
  index: string;
  label: string;
  dark?: boolean;
}) {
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
