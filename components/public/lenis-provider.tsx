"use client";

import Lenis from "lenis";
import { useEffect } from "react";
import "lenis/dist/lenis.css";

// Smooth scrolling for the whole site (Lenis 1.3.29, native-scroll mode).
// Lenis animates the real window scroll, so framer-motion's useScroll —
// the Visit pin, the Lookbook fan, the scrubs and the nav solid thresholds
// — keeps reading the true scroll position. Anchor links glide instead of
// jumping; the -120 offset leaves the same clearance under the ~90px nav
// as the CSS scroll-margin on sections.
export function LenisProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const lenis = new Lenis({
      autoRaf: true,
      // Wheel feel matches the original (measured 29 Nov 2026, same
      // 250px flick): ~73px at 100ms, ~125px at 200ms, settling ~247px
      // — an exponential approach with τ ≈ 290ms. The default lerp 0.1
      // (τ ≈ 160ms) jumps too fast: 126px at 100ms, done by ~600ms.
      lerp: 0.055,
      anchors: { offset: -120 },
    });
    return () => lenis.destroy();
  }, []);

  return <>{children}</>;
}
