"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { photo } from "@/lib/photos";

// Before/After drag slider (ANIMATION-TIMINGS.md §6): handle starts at
// exactly 50%, drag is 1:1 with the pointer — no spring-back, no lag —
// and it stays where you drop it. Before on the left, After on the right.
// The Before photo is clipped with clip-path, never resized, so neither
// photo stretches as the handle moves.
//
// Size matches the live original (measured 1440px): the frame is
// 781×625, aspect 5:4 — the old full-width 16:10 frame was far bigger
// than the original and crowded the section out.
export function BeforeAfter({
  before,
  after,
  beforeAlt,
  afterAlt,
}: {
  before: string;
  after: string;
  beforeAlt: string;
  afterAlt: string;
}) {
  const frame = useRef<HTMLDivElement>(null);
  const [split, setSplit] = useState(50);
  const dragging = useRef(false);

  function move(clientX: number) {
    const rect = frame.current?.getBoundingClientRect();
    if (!rect) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSplit(Math.min(100, Math.max(0, pct)));
  }

  return (
    <div
      ref={frame}
      className="relative aspect-[5/4] w-full max-w-[781px] cursor-ew-resize touch-none select-none overflow-hidden rounded-[24px] bg-[#2F2A26]"
      onPointerDown={(e) => {
        dragging.current = true;
        e.currentTarget.setPointerCapture(e.pointerId);
        move(e.clientX);
      }}
      onPointerMove={(e) => {
        if (dragging.current) move(e.clientX);
      }}
      onPointerUp={() => {
        dragging.current = false;
      }}
      onPointerCancel={() => {
        dragging.current = false;
      }}
      role="slider"
      aria-label="Compare before and after"
      aria-valuenow={Math.round(split)}
      aria-valuemin={0}
      aria-valuemax={100}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") setSplit((s) => Math.max(0, s - 5));
        if (e.key === "ArrowRight") setSplit((s) => Math.min(100, s + 5));
      }}
    >
      <Image
        src={photo(after)}
        alt={afterAlt}
        fill
        sizes="(max-width: 768px) 100vw, 781px"
        className="object-cover"
        draggable={false}
      />
      <Image
        src={photo(before)}
        alt={beforeAlt}
        fill
        sizes="(max-width: 768px) 100vw, 781px"
        className="object-cover"
        style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
        draggable={false}
      />

      <span className="absolute left-4 top-4 rounded-[8px] bg-black/75 px-[14px] py-1.5 text-sm font-semibold text-white">
        Before
      </span>
      <span className="absolute right-4 top-4 rounded-[8px] bg-black/75 px-[14px] py-1.5 text-sm font-semibold text-white">
        After
      </span>

      <div
        className="absolute inset-y-0 w-0.5 bg-white"
        style={{ left: `${split}%` }}
        aria-hidden="true"
      />
      <div
        className="absolute top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize items-center justify-center rounded-full border-2 border-white/20 bg-white text-base font-semibold text-[#1C1917] shadow-lg"
        style={{ left: `${split}%` }}
        aria-hidden="true"
      >
        <span className="flex items-center gap-0.5" aria-hidden="true">
          <span>‹</span>
          <span>›</span>
        </span>
      </div>
    </div>
  );
}
