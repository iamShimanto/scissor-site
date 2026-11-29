// First-hero preload, rendered in the STATIC shell (outside the Suspense
// boundary) so the browser starts fetching the hero photo with the first
// HTML flush instead of waiting for the streamed hero chunk.
//
// Measured 29 Nov 2026 (pass #4, local prod build): the shell flushes at
// ~91ms but the hero chunk — and with it next/image's own preload link —
// only arrives at ~320ms; through the proxy / on the live site that gap
// stretches to seconds (live FCP 3.6s, hero image still pending at ~4s),
// which is the blank dark hero rectangle on cold load. A preload in the
// shell closes most of that gap: the 244KB hero webp downloads while the
// server renders the rest of the page.
//
// The imageSrcSet/imageSizes MUST match next/image's output for the hero
// <Image> exactly (same widths, same q=75, same sizes string), or the
// browser downloads the image twice — once for the preload, once for the
// <img>. The widths below are next/image's defaults (no custom image
// config in next.config.ts); verified against the rendered HTML.
const WIDTHS = [640, 750, 828, 1080, 1200, 1920, 2048, 3840];

export function HeroPreload({ stem, sizes }: { stem: string; sizes: string }) {
  const srcSet = WIDTHS.map(
    (w) => `/_next/image?url=%2Fphotos%2F${stem}&w=${w}&q=75 ${w}w`,
  ).join(", ");
  // React 19 hoists <link rel="preload"> rendered anywhere to <head>.
  return <link rel="preload" as="image" imageSrcSet={srcSet} imageSizes={sizes} />;
}
