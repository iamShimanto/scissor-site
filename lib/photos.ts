// Photo map for the public site.
// Stem → /photos/<stem>.jpg, per ~/workspace/scissor-penpot/images/INVENTORY.md.
// Every file listed here exists under public/photos/ (80 JPEGs).

export function photo(stem: string): string {
  return `/photos/${stem}.jpg`;
}

// Hero crossfade, in display order 1 → 3 → 2 → 1 (ANIMATION-TIMINGS.md §1):
// (1) open salon floor, (2) blow-drying long wavy hair, (3) skin fade.
export const heroPhotos = [
  { stem: "p02-hero", alt: "Barber at work on the open salon floor" },
  { stem: "p10-look-03", alt: "Blow-drying long wavy hair" },
  { stem: "p01-hero", alt: "Barber giving a skin fade in warm light" },
];

// Rotation order as index into heroPhotos: 1 → 3 → 2, then repeat.
export const heroRotation = [0, 2, 1];

export const studioPhoto = { stem: "p03-studio", alt: "The studio — open floor, mirrors and chairs" };

export const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Stylists", href: "#stylists" },
  { label: "Reviews", href: "#reviews" },
  { label: "Lookbook", href: "#lookbook" },
  { label: "FAQ", href: "#faq" },
];
