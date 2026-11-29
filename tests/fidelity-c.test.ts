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
  assert.match(visit, /0\.417/);
  assert.match(visit, /0\.208/);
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
