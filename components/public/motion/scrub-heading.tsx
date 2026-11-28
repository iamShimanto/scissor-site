"use client";

import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef } from "react";

// Section heading scrubbed grey → ink word by word over ~300px of scroll
// (ANIMATION-TIMINGS.md §3). Each word gets its own slice of the scroll
// range, so the heading inks in left to right as you scroll through it.
function ScrubWord({
  word,
  progress,
  range,
  end,
  flow = false,
}: {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
  end: string;
  // Flowing heading: words are plain inline spans separated by real spaces,
  // so the line wraps exactly like normal text. Otherwise words are
  // inline-block with a fixed margin (the original behaviour).
  flow?: boolean;
}) {
  const color = useTransform(progress, range, ["#A8A29E", end]);
  return (
    <motion.span
      style={{ color }}
      className={flow ? "inline" : "mr-[0.28em] inline-block"}
    >
      {word}
    </motion.span>
  );
}

export function ScrubHeading({
  lines,
  className,
  dark = false,
  ink,
  tan,
  flow = false,
}: {
  // One string per visual line. Prefix a line with "tan:" and the whole line
  // scrubs grey → tan, e.g. "tan:beards and balayage." Prefix a single word
  // with "~" and only that word goes tan, so a flowing heading can mix ink
  // and tan words, e.g. "From first hello to the ~final ~mirror."
  lines: string[];
  className?: string;
  // Dark section: plain words end at cream instead of near-black.
  dark?: boolean;
  // End colour for plain words (default #1C1917, or cream when dark).
  ink?: string;
  // End colour for tan words (default #92745B).
  tan?: string;
  // Flowing heading: one block that wraps naturally (words inline, real
  // spaces), instead of forced lines with fixed word margins.
  flow?: boolean;
}) {
  const ref = useRef<HTMLHeadingElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "start 0.35"],
  });

  const inkEnd = dark ? "#F7F5F0" : (ink ?? "#1C1917");
  const tanEnd = tan ?? "#92745B";

  const perLine = lines.map((line) => {
    const tanLine = line.startsWith("tan:");
    const words = (tanLine ? line.slice(4) : line).split(" ").map((word) => {
      // "~word" marks one word tan inside a mixed line.
      const wordTan = tanLine || word.startsWith("~");
      return { text: wordTan && word.startsWith("~") ? word.slice(1) : word, tan: wordTan };
    });
    return { words };
  });
  const total = perLine.reduce((sum, l) => sum + l.words.length, 0);
  // Word ranges, computed up front — no mutation inside the JSX below.
  const ranged = perLine.map((line, li) => ({
    words: line.words.map((word, wi) => {
      const index =
        perLine.slice(0, li).reduce((n, l) => n + l.words.length, 0) + wi;
      return { ...word, start: index / total, end: (index + 1) / total };
    }),
  }));

  return (
    <h2 ref={ref} className={className}>
      {ranged.map((line, li) => (
        <span key={li} className="block">
          {line.words.map((w, wi) => (
            <span key={`${li}-${w.text}`}>
              {flow && wi > 0 ? " " : null}
              <ScrubWord
                word={w.text}
                progress={scrollYProgress}
                range={[w.start, w.end]}
                end={w.tan ? tanEnd : inkEnd}
                flow={flow}
              />
            </span>
          ))}
        </span>
      ))}
    </h2>
  );
}
