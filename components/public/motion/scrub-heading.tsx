"use client";

import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef } from "react";

// Section heading scrubbed grey → black word by word over ~300px of scroll
// (ANIMATION-TIMINGS.md §3). Each word gets its own slice of the scroll
// range, so the heading inks in left to right as you scroll through it.
function ScrubWord({
  word,
  progress,
  range,
  tan = false,
}: {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
  tan?: boolean;
}) {
  const color = useTransform(progress, range, ["#A8A29E", tan ? "#92745B" : "#1C1917"]);
  return (
    <motion.span style={{ color }} className="mr-[0.28em] inline-block">
      {word}
    </motion.span>
  );
}

export function ScrubHeading({
  lines,
  className,
}: {
  // One string per visual line. Prefix a line with "tan:" and it scrubs
  // grey → tan instead of grey → black, e.g. "tan:beards and balayage."
  lines: string[];
  className?: string;
}) {
  const ref = useRef<HTMLHeadingElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "start 0.35"],
  });

  const perLine = lines.map((line) => {
    const tan = line.startsWith("tan:");
    return { tan, words: (tan ? line.slice(4) : line).split(" ") };
  });
  const total = perLine.reduce((sum, l) => sum + l.words.length, 0);
  // Word ranges, computed up front — no mutation inside the JSX below.
  const ranged = perLine.map((line, li) => ({
    tan: line.tan,
    words: line.words.map((word, wi) => {
      const index =
        perLine.slice(0, li).reduce((n, l) => n + l.words.length, 0) + wi;
      return { word, start: index / total, end: (index + 1) / total };
    }),
  }));

  return (
    <h2 ref={ref} className={className}>
      {ranged.map((line, li) => (
        <span key={li} className="block">
          {line.words.map((w) => (
            <ScrubWord
              key={`${li}-${w.word}`}
              word={w.word}
              progress={scrollYProgress}
              range={[w.start, w.end]}
              tan={line.tan}
            />
          ))}
        </span>
      ))}
    </h2>
  );
}
