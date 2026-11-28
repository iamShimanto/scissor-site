"use client";

import type { ReactNode } from "react";

// Left-moving marquee (ANIMATION-TIMINGS.md §4). The track holds two copies
// of the children so the loop is seamless; `duration` is the time for one
// full loop. `pauseOnHover` is available but currently unused — both
// marquees on the original run without pausing (measured: hovered speed
// identical to unhovered). Keyframes live in globals.css.
export function Marquee({
  children,
  duration,
  pauseOnHover = false,
  className,
}: {
  children: ReactNode;
  duration: number; // seconds per loop
  pauseOnHover?: boolean;
  className?: string;
}) {
  return (
    <div className={`overflow-hidden ${pauseOnHover ? "marquee-pause" : ""} ${className ?? ""}`}>
      <div className="marquee-track flex w-max items-center" style={{ animationDuration: `${duration}s` }}>
        <div className="flex items-center">{children}</div>
        <div className="flex items-center" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}
