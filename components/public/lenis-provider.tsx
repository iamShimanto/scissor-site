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
      // Wheel feel matches the original (measured 29 Nov 2026, clean
      // in-page flick protocol — wheel event dispatched in-page, sampled
      // on performance.now() — 300px flick from scrollY 4000, pass #4):
      // the original moves ~48px at ~80ms, ~111px at ~120ms, ~194px at
      // ~300ms, ~233px at ~400ms, ~292px at ~1s, settling 300px at
      // ~1.6–2s (τ ≈ 210ms). lerp 0.075 ran +0–28px ahead through the
      // curve; 0.055 lagged ~10–18px behind; 0.065 centres it (τ ≈ 245ms
      // at 60fps). Total drift is 300px and the settle time ~1.6s on both
      // sites either way — the earlier "no coast" reading was screenshots
      // taken after the coast had already finished.
      lerp: 0.065,
      anchors: { offset: -120 },
    });
    return () => lenis.destroy();
  }, []);

  return <>{children}</>;
}
