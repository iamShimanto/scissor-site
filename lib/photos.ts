// Photo map for the public site.
//
// Stems keep their extension when they have one ("sty-priya.webp" — the
// original's own files, downloaded from framerusercontent, research
// §11); bare stems ("p07-priya") resolve to the older .jpg stand-ins
// still used by the admin. Every file listed here exists under
// public/photos/.

export function photo(stem: string): string {
  return stem.includes(".") ? `/photos/${stem}` : `/photos/${stem}.jpg`;
}

// Hero crossfade, in cycle order (research §1, "Hero rotator"):
// (1) blow-drying long wavy hair in front of a backlit arched mirror →
// (2) open salon floor, barber trimming a beard + colourist on foils →
// (3) barber giving a young man a skin fade. 5 s hold each, ~2 s
// crossfade, slow zoom OUT 1.08 → 1.00 over the hold.
export const heroPhotos = [
  { stem: "h1-blowdry.webp", alt: "Stylist blow drying a client's long wavy hair in front of a backlit arched mirror" },
  { stem: "h2-floor.webp", alt: "Open salon floor with a barber trimming a beard and a colourist applying foils" },
  { stem: "h3-fade.webp", alt: "Barber giving a young man a skin fade in a warm salon with backlit arched mirrors" },
];

// Rotation order as index into heroPhotos — sequential, 1 → 2 → 3.
export const heroRotation = [0, 1, 2];

export const studioPhoto = { stem: "p03-studio", alt: "The studio — open floor, mirrors and chairs" };

// Nav hrefs, exactly as the original's (research §0): Studio is an
// anchor on the homepage (#studio), NOT a page. "Book a chair" goes to
// /contact, where the booking form lives.
export const navLinks = [
  { label: "About", href: "/about" },
  { label: "Studio", href: "/#studio" },
  { label: "Services", href: "/services" },
  { label: "Stylists", href: "/stylists" },
  { label: "Contact", href: "/contact" },
];

export const logoImage = { src: "/photos/logo-scissor.png", alt: "Scissor" };
export const wordmarkImage = { src: "/photos/wordmark.png", alt: "" };
