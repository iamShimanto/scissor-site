// Fidelity checks for Agent C's pass (items 14–17, 19–22, 25–27, 29–30):
// per-page eyebrow numbers, /about gallery (A)–(E) labels, booking
// validation incl. the item-20 case, hero/legal/footer geometry.
// Run with: node --test tests/fidelity-c.test.ts   (node --test, no test
// framework needed — same style as the other tests in this folder).
// The LIVE submit flow (real Playwright clicks on the dev server:
// fill → "Sending your request" → "Thanks, we will call you soon", store
// untouched) is covered by ~/workspace/tools/shots/booking-repro-agent-c.mjs
// — the repo's node --test runner cannot import .tsx components, so the
// live flow lives in that script, not here.
import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
// @ts-expect-error TS5097 — the .ts extension is required for Node's
// type-stripping test runner; Next resolves the same path fine.
import { aboutPage, business } from "../lib/data.ts";

const root = join(fileURLToPath(import.meta.url), "..", "..");
const read = (rel: string) => readFileSync(join(root, rel), "utf8");

// --- Eyebrow: the pill is the default rendering everywhere (item 22) ---
test("eyebrow renders as a pill by default (no plain-text branch)", () => {
  const reveal = read("components/public/motion/reveal.tsx");
  assert.match(reveal, /w-\[29px\]/);
  assert.match(reveal, /w-\[33px\]/);
  assert.match(reveal, /bg-\[#F7F5F0\]/);
  assert.doesNotMatch(reveal, /text-xs font-bold tracking-wide/);
  assert.doesNotMatch(reveal, /pill\?: boolean/);
});

// --- Page-aware eyebrow numbers (item 27) ---
test("/services numbers: Services 02, Add-ons 03, Visit 04, FAQ 05, Booking 06", () => {
  const page = read("app/services/page.tsx");
  assert.match(page, /<Services services=\{site\.services\} eyebrowIndex="02"/);
  assert.match(page, /<Eyebrow index="03" label="Add-ons"/);
  assert.match(page, /<Visit visitCards=\{site\.visitCards\} eyebrowIndex="04"/);
  assert.match(page, /<Faq business=\{site\.business\} faqs=\{site\.faqs\} eyebrowIndex="05"/);
  assert.match(page, /<Booking business=\{site\.business\} eyebrowIndex="06"/);
});

test("/stylists numbers: team 02, Reviews 03, Booking 04", () => {
  const page = read("app/stylists/page.tsx");
  assert.match(page, /<Eyebrow index="02" label="The team"/);
  assert.match(page, /eyebrowIndex="03"/);
  assert.match(page, /<Booking business=\{site\.business\} eyebrowIndex="04"/);
});

test("/contact numbers: Booking 02, Visit the studio 03", () => {
  const page = read("app/contact/page.tsx");
  assert.match(page, /<Booking business=\{business\} eyebrowIndex="02"/);
  assert.match(page, /<Eyebrow index="03" label="Visit the studio"/);
});

test("/about numbers: story 02, values 03, space 05, stylists 04 (swapped)", () => {
  const page = read("app/about/page.tsx");
  assert.match(page, /<Eyebrow index="02" label="Our story"/);
  assert.match(page, /<Eyebrow index="03" label="What we stand for"/);
  assert.match(page, /<Eyebrow index="05" label="The space"/);
  assert.match(page, /<Stylists stylists=\{site\.stylists\} eyebrowIndex="04"/);
});

test("homepage defaults are the homepage numbers", () => {
  assert.match(read("components/public/services.tsx"), /eyebrowIndex = "03"/);
  assert.match(read("components/public/faq.tsx"), /eyebrowIndex = "10"/);
  assert.match(read("components/public/reviews.tsx"), /eyebrowIndex = "08"/);
  assert.match(read("components/public/booking.tsx"), /eyebrowIndex = "11"/);
  assert.match(read("components/public/visit.tsx"), /eyebrowIndex = "07"/);
  assert.match(read("components/public/stylists.tsx"), /eyebrowIndex = "06"/);
});

// --- /about gallery (A)–(E) labels (item 26) + values numbers (item 27) ---
test("/about gallery labels are (A)–(E) in order", () => {
  assert.deepEqual(
    aboutPage.spacePhotos.map((p: { label: string }) => p.label),
    ["The barber floor", "The colour bar", "Wash lounge", "Product shelf", "Reception"],
  );
  const page = read("app/about/page.tsx");
  assert.match(page, /\(A\) \{about\.spacePhotos\[0\]\.label\}/);
  assert.match(page, /\["B", "C", "D", "E"\]/);
});

test("/about values cards carry numbers 01–04", () => {
  assert.deepEqual(
    aboutPage.promises.map((p: { n: string }) => p.n),
    ["01", "02", "03", "04"],
  );
  assert.match(read("app/about/page.tsx"), /\{promise\.n\}/);
});

// --- Booking validation, item-20 case (item 20) ---
test("booking item-20 case: 2026-12-15 is a Tuesday, not a Monday", () => {
  assert.equal(new Date("2026-12-15T12:00:00").getDay(), 2);
  assert.equal(new Date("2026-12-14T12:00:00").getDay(), 1);
});

test("booking options include the item-20 service and stylist", () => {
  const booking = read("components/public/booking.tsx");
  assert.match(booking, /"Skin fade"/);
  assert.match(booking, /"No preference"/);
});

test("booking validation rules: name, phone, email, service, Monday", () => {
  const booking = read("components/public/booking.tsx");
  assert.match(booking, /form\.name\.trim\(\)\.length < 2/);
  assert.match(booking, /form\.phone\.replace\(\/\\D\/g, ""\)\.length < 7/);
  assert.match(booking, /!form\.service/);
  assert.match(booking, /getDay\(\) === 1/);
  assert.match(booking, /validateBookingForm/);
});

test("booking submit states: incomplete, complete, sending, thanks", () => {
  const booking = read("components/public/booking.tsx");
  assert.match(booking, /Please fill in the required fields/);
  assert.match(booking, /Request appointment →/);
  assert.match(booking, /Sending your request/);
  assert.match(booking, /Thanks, we will call you soon/);
  // Incomplete state is the tan-grey #6B635B, complete state dark #302C28.
  assert.match(booking, /bg-\[#6B635B\]/);
  assert.match(booking, /bg-\[#302C28\] text-\[#F7F5F0\]/);
});

test("booking panels: dark contact left, cream form right, tan section", () => {
  const booking = read("components/public/booking.tsx");
  assert.match(booking, /bg-\[#E5D9CA\]/);
  assert.match(booking, /bg-\[#1F1C19\]/);
  assert.match(booking, /xl:grid-cols-\[608px_608px\]/);
  // The panel shows the street address without the ZIP (derived from the
  // store's full address) and the hours spelled out.
  assert.match(booking, /streetAddress\(business\.address\)/);
  assert.equal(business.address, "214 Wythe Ave, Brooklyn, NY 11249");
  assert.match(booking, /Tue to Sun/);
  // The form never writes the admin store: no fetch, no store import.
  assert.doesNotMatch(booking, /fetch\(/);
  assert.doesNotMatch(booking, /admin-store/);
});

// --- Stylists (items 14–15) ---
test("stylists homepage: header left (446px), two card columns, right 140px lower", () => {
  const stylists = read("components/public/stylists.tsx");
  assert.match(stylists, /lg:w-\[446px\]/);
  assert.match(stylists, /lg:gap-\[80px\]/);
  assert.match(stylists, /md:py-\[140px\]/);
  assert.match(stylists, /md:text-\[64px\]/);
  assert.match(stylists, /stylists\.slice\(0, 2\)/);
  assert.match(stylists, /stylists\.slice\(2, 4\)/);
  assert.match(stylists, /lg:mt-\[140px\]/);
  // Cards: square photo, role pill on the photo, name 26px below it.
  assert.match(stylists, /aspect-\[345\/460\]/);
  assert.match(stylists, /absolute left-4 top-4.*bg-\[#F7F5F0\]/);
  assert.match(stylists, /mt-\[26px\]/);
  assert.doesNotMatch(stylists, /\[stylists\[0\], stylists\[2\], stylists\[1\], stylists\[3\]\]/);
});

// --- Visit + Lookbook (items 16–17) ---
test("visit pin is 2160px with direct scroll-linked transforms (no spring)", () => {
  const visit = read("components/public/visit.tsx");
  assert.match(visit, /100vh\+2160px/);
  assert.doesNotMatch(visit, /useSpring/);
  // Pass #4 re-measured windows on the original (pin ≈ 2150px): card 1
  // [0, 0.35], card 2 [0.19, 0.63], card 3 [0.43, 0.84], card 4
  // [0.63, 0.98] — the old 0.417/0.208 stagger is superseded.
  assert.match(visit, /0\.35/);
  assert.match(visit, /0\.19/);
  assert.match(visit, /0\.63/);
  assert.match(visit, /0\.43/);
  assert.match(visit, /0\.84/);
  assert.match(visit, /0\.98/);
  assert.doesNotMatch(visit, /0\.208/);
});

test("lookbook desktop geometry scales by vw/1920, pin 3562px", () => {
  const lookbook = read("components/public/lookbook.tsx");
  assert.match(lookbook, /405 \* s/);
  assert.match(lookbook, /555 \* s/);
  assert.match(lookbook, /367 \* s/);
  assert.match(lookbook, /0, 65, 156, 273, 417, 450, 449/);
  assert.match(lookbook, /Math\.max\(0\.49/);
  assert.match(lookbook, /100vh\+3562px/);
});

// --- Subpage heroes + legal (items 25, 30) ---
test("subpage heroes use the overlay pattern with 80px two-tone H1", () => {
  const hero = read("components/public/page-hero.tsx");
  assert.match(hero, /md:text-\[80px\]/);
  assert.match(hero, /bg-\[rgba\(245,238,230,0\.12\)\]/);
  assert.match(hero, /blur\(8px\)/);
  for (const [pageFile, label] of [
    ["app/about/page.tsx", "About Scissor"],
    ["app/services/page.tsx", "Services"],
    ["app/stylists/page.tsx", "Stylists"],
    ["app/contact/page.tsx", "Contact"],
  ] as const) {
    assert.match(read(pageFile), new RegExp(`pill=\\{\\{ index: "01", label: "${label}" \\}\\}`));
  }
  // The "Stylists" / "Contact" first H1 lines are gone.
  assert.doesNotMatch(read("app/stylists/page.tsx"), /lines=\{\["Stylists"/);
  assert.doesNotMatch(read("app/contact/page.tsx"), /lines=\{\["Contact"/);
});

test("legal pages: dark hero panel + Questions sidebar, no closing block", () => {
  const legal = read("components/public/legal-page.tsx");
  assert.match(legal, /md:h-\[416px\]/);
  assert.match(legal, /bg-\[#1F1C19\]/);
  assert.match(legal, /Last updated October 2026/);
  assert.match(legal, /bg-\[#E5D9CA\]/);
  assert.match(legal, /Questions\?/);
  assert.match(legal, /Email the studio/);
  assert.doesNotMatch(legal, /LegalClosing/);
  assert.equal(existsSync(join(root, "components/public/legal-closing.tsx")), false);
});

// --- Footer (item 21) + contact map (item 29) ---
test("footer: dark bg, two-tone CTA row, one bottom row, no Framer credit", () => {
  const footer = read("components/public/footer.tsx");
  assert.match(footer, /bg-\[#1F1C19\]/);
  assert.match(footer, /Ready for your <span className="text-\[#C9A98A\]">next cut\?<\/span>/);
  assert.match(footer, /Cuts, colour and grooming in Brooklyn/);
  assert.doesNotMatch(footer, /Create a free website with Framer/);
  assert.doesNotMatch(footer, /bg-\[#2F2A26\]/);
  // The Visit address breaks after "Brooklyn," — street line 1, ZIP line 2.
  assert.match(footer, /lastIndexOf\(","\)/);
  assert.match(footer, /\{street\},/);
});

test("contact map is a real Leaflet OSM map, 580px column, popup open", () => {
  const map = read("components/public/contact-map.tsx");
  // Leaflet is bundled from npm (no CDN script — the sandbox egress proxy
  // intermittently fails unpkg, which left the map a blank box).
  assert.match(map, /import L from "leaflet"/);
  assert.match(map, /import "leaflet\/dist\/leaflet\.css"/);
  assert.doesNotMatch(map, /unpkg\.com/);
  const pkg = JSON.parse(read("package.json"));
  assert.equal(pkg.dependencies.leaflet, "1.9.4");
  assert.match(map, /tile\.openstreetmap\.org/);
  assert.match(map, /setView\(\[LAT, LNG\], 17\)/);
  assert.match(map, /40\.71818/);
  assert.match(map, /-73\.96208/);
  assert.match(map, /openPopup\(\)/);
  assert.match(read("app/contact/page.tsx"), /lg:grid-cols-\[580px_minmax\(0,1fr\)\]/);
  assert.doesNotMatch(read("app/contact/page.tsx"), /openstreetmap\.org\/export\/embed/);
});

test("contact hours rows match the original", () => {
  assert.equal(business.walkIns, "Every morning until noon");
  const page = read("app/contact/page.tsx");
  assert.match(page, /Tuesday to Sunday/);
  assert.match(page, /9 am to 8 pm/);
  assert.match(page, /btn-wipe-outline-dark/);
});

// --- Pass #4 (29 Nov 2026): hero dots, Visit pin, Lenis coast, nav
// legibility, first-paint preload. Measurements live in
// .verify-final/pass4-orig-measure.json + pass4-orig-visit2.json. ---

test("pass4 item 1: hero dots are SQUARES with active/inactive opacity (original: radius 0, active op 1, inactive op 0.35)", () => {
  const hero = read("components/public/hero.tsx");
  assert.match(hero, /h-2\.5 w-2\.5 bg-\[#F7F5F0\]/);
  assert.doesNotMatch(hero, /rounded-full/);
  assert.match(hero, /opacity-100/);
  assert.match(hero, /opacity-35/);
  assert.match(hero, /step % heroRotation\.length === i \? "opacity-100" : "opacity-35"/);
});

test("pass4 item 2: Visit cards rise on the original's measured windows and fade 1 - y/800", () => {
  const visit = read("components/public/visit.tsx");
  assert.match(visit, /\[\s*0,\s*0\.35,\s*1\s*\]/);
  assert.match(visit, /\[\s*0,\s*0\.19,\s*0\.63,\s*1\s*\]/);
  assert.match(visit, /\[\s*0,\s*0\.43,\s*0\.84,\s*1\s*\]/);
  assert.match(visit, /\[\s*0,\s*0\.63,\s*0\.98,\s*1\s*\]/);
  assert.match(visit, /1 - dy \/ 800/);
  assert.match(visit, /style=\{\{ y, opacity \}\}/);
  // Step images stay LANDSCAPE 286x185 (re-measured on the original for
  // pass #4) — never portrait.
  assert.match(visit, /md:aspect-\[286\/185\]/);
});

test("pass4 item 3: Lookbook has NO fold-back — the original exits fully fanned (spread 4779 at pin end), so nothing to change", () => {
  const lb = read("components/public/lookbook.tsx");
  assert.match(lb, /WHEEL_C/);
  assert.doesNotMatch(lb, /fold/i);
});

test("pass4 item 4: Lenis lerp matches the original's ~210ms flick time constant", () => {
  const lenis = read("components/public/lenis-provider.tsx");
  assert.match(lenis, /lerp: 0\.065/);
});

test("pass4 item 5: nav takes a per-page solid threshold; legal pages go solid at 330/270", () => {
  const nav = read("components/public/nav.tsx");
  assert.match(nav, /solidAt\?: \{ desktop: number; mobile: number \}/);
  assert.match(nav, /solidAt\?\.mobile \?\? 910/);
  assert.match(nav, /solidAt\?\.desktop \?\? 985/);
  assert.match(read("app/privacy/page.tsx"), /<Nav solidAt=\{\{ desktop: 330, mobile: 270 \}\} \/>/);
  assert.match(read("app/terms/page.tsx"), /<Nav solidAt=\{\{ desktop: 330, mobile: 270 \}\} \/>/);
  // Full-viewport-hero pages keep the default 985/910 thresholds.
  assert.match(read("app/services/page.tsx"), /<Nav \/>/);
  assert.match(read("app/stylists/page.tsx"), /<Nav \/>/);
});

test("pass4 item 6: first hero image preloads with the static shell (outside Suspense)", () => {
  const preload = read("components/public/hero-preload.tsx");
  assert.match(preload, /rel="preload" as="image"/);
  assert.match(preload, /imageSrcSet/);
  assert.match(preload, /imageSizes/);
  assert.match(preload, /\[640, 750, 828, 1080, 1200, 1920, 2048, 3840\]/);
  const layout = read("app/layout.tsx");
  // The homepage preload lives in app/page.tsx (outside Suspense), NOT
  // in the root layout — a layout preload would make every subpage
  // download the homepage hero image for nothing.
  assert.doesNotMatch(layout, /HeroPreload/);
  assert.match(
    read("app/page.tsx"),
    /<HeroPreload stem="h1-blowdry\.webp" sizes="100vw" \/>/,
  );
  assert.match(read("app/services/page.tsx"), /<HeroPreload stem="pg-services\.webp" sizes="100vw" \/>/);
  assert.match(read("app/stylists/page.tsx"), /<HeroPreload stem="pg-stylists\.webp" sizes="100vw" \/>/);
  assert.match(read("app/contact/page.tsx"), /<HeroPreload stem="pg-contact\.webp" sizes="100vw" \/>/);
  assert.match(read("app/about/page.tsx"), /<HeroPreload stem="ab-hero\.webp" sizes="100vw" \/>/);
});

test("hero is full-bleed on desktop (Sir 29 Nov 17:03: image covers the width, no side frame)", () => {
  const hero = read("components/public/hero.tsx");
  assert.match(hero, /<div className="hidden md:block">/);
  assert.match(hero, /h-\[100vh\] min-h-\[940px\]/);
  assert.doesNotMatch(hero, /hidden p-4 md:block/);
  assert.doesNotMatch(hero, /calc\(100vh-32px\)/);
});

test("subpage heroes are full-bleed too (Sir 30 Nov 00:22: many pages, not just home)", () => {
  const pageHero = read("components/public/page-hero.tsx");
  assert.doesNotMatch(pageHero, /<div className="p-4">/);
  assert.match(pageHero, /h-\[100vh\] min-h-\[560px\]/);
  assert.doesNotMatch(pageHero, /calc\(100vh-32px\)/);
  const legal = read("components/public/legal-page.tsx");
  assert.doesNotMatch(legal, /px-4 pt-4/);
  assert.doesNotMatch(legal, /rounded-\[4px\] bg-\[#1F1C19\]/);
  const notFound = read("app/not-found.tsx");
  assert.doesNotMatch(notFound, /<div className="p-4">/);
  assert.doesNotMatch(notFound, /rounded-\[24px\]/);
});

test("reviews pills strip hides its scrollbar (Sir 30 Nov 10:22: the bar under the pills looks bad)", () => {
  const reviews = read("components/public/reviews.tsx");
  assert.match(reviews, /no-scrollbar mt-16 flex gap-3 overflow-x-auto/);
  const css = read("app/globals.css");
  assert.match(css, /\.no-scrollbar \{/);
  assert.match(css, /scrollbar-width:\s*none/);
  assert.match(css, /\.no-scrollbar::-webkit-scrollbar \{\s*display: none;/);
});

test("stylists left column is sticky at top 120px (original measures sticky 120px; Sir 30 Nov 10:20)", () => {
  const stylists = read("components/public/stylists.tsx");
  assert.match(
    stylists,
    /lg:sticky lg:top-\[120px\] lg:w-\[446px\] lg:shrink-0 lg:self-start/,
  );
});

test("pass4 item 5b: PageHero uses the original's single full-hero gradient (solid dark top scrim)", () => {
  const hero = read("components/public/page-hero.tsx");
  assert.match(hero, /linear-gradient\(rgb\(31,28,25\)_0%,rgba\(0,0,0,0\)_26%,rgba\(0,0,0,0\)_34%,rgb\(31,28,25\)_92%\)/);
  assert.doesNotMatch(hero, /from-black\/50/);
  assert.doesNotMatch(hero, /from-black\/60/);
});

test("pass4 item 6b: /contact has no inline <style> (React #419 hydration error) — pin styles live in globals.css", () => {
  const map = read("components/public/contact-map.tsx");
  assert.doesNotMatch(map, /<style>\{/);
  assert.match(map, /scissor-pin/);
  const css = read("app/globals.css");
  assert.match(css, /\.scissor-pin \{/);
  assert.match(css, /border-radius: 50% 50% 50% 0/);
});

test("pass4 item 6c: Leaflet map loads client-only (ssr:false) so production hydration cannot mismatch", () => {
  const lazy = read("components/public/contact-map-lazy.tsx");
  assert.match(lazy, /"use client"/);
  assert.match(lazy, /ssr: false/);
  assert.match(lazy, /h-\[420px\]/);
  assert.match(lazy, /lg:h-\[611px\]/);
  const page = read("app/contact/page.tsx");
  assert.match(page, /ContactMapLazy/);
  assert.doesNotMatch(page, /from "@\/components\/public\/contact-map"/);
  assert.match(read("components/public/contact-map.tsx"), /L\.map\(holder\.current/);
  assert.match(read("components/public/contact-map.tsx"), /openPopup\(\)/);
});
