// Arithmetic checks for the public site, mirroring VERIFY.md §4 (12/12).
// Run with: npm test   (node --test, no test framework needed)
import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import {
  aboutPage,
  aboutServices,
  addOns,
  allServicesSubtotal,
  boardCount,
  business,
  care,
  careSubtotal,
  colour,
  colourSubtotal,
  cuts,
  cutsSubtotal,
  danielSpend,
  faqs,
  grooming,
  groomingSubtotal,
  lookbook,
  mostBooked,
  pendingRequests,
  reviewPills,
  reviews,
  serviceCategoryMeta,
  stylistToday,
  stylistTodayTotal,
  stylists,
  todayBookings,
  todayRevenue,
  transformationCases,
  visitSteps,
  weekRevenue,
  weekRevenueTotal,
  whyScissor,
} from "../lib/data.ts";
import { heroPhotos, heroRotation, photo } from "../lib/photos.ts";
import { taka, toBdt } from "../lib/money.ts";

const sum = (ns: number[]) => ns.reduce((a, b) => a + b, 0);

test("1 · Cuts 5650+8150+10650+4400 = ৳28,850", () => {
  assert.equal(sum(cuts.map((s) => s.price)), 28850);
  assert.equal(cutsSubtotal, 28850);
});

test("2 · Colour 17550+27550+9400+6900 = ৳61,400", () => {
  assert.equal(sum(colour.map((s) => s.price)), 61400);
  assert.equal(colourSubtotal, 61400);
});

test("3 · All 16 services 28850+61400+22550+43850 = ৳156,650", () => {
  assert.equal(cutsSubtotal, 28850);
  assert.equal(colourSubtotal, 61400);
  assert.equal(groomingSubtotal, 22550);
  assert.equal(careSubtotal, 43850);
  assert.equal(allServicesSubtotal, 156650);
  assert.equal(cuts.length + colour.length + grooming.length + care.length, 16);
});

test("4 · Today bookings 7+5+4+1+1 = 18", () => {
  const { confirmed, completed, pending, cancelled, noShow, total } = todayBookings;
  assert.equal(confirmed + completed + pending + cancelled + noShow, 18);
  assert.equal(total, 18);
  assert.equal(pending, pendingRequests);
  assert.equal(todayRevenue, 160900);
});

test("5 · Week revenue 147850+165400+155350+182950+161650+160900+85950 = ৳10,60,050", () => {
  assert.equal(weekRevenue.length, 7);
  assert.equal(sum(weekRevenue), 1060050);
  assert.equal(weekRevenueTotal, 1060050);
});

test("6 · Stylist today 5+4+4+3 = 16 (+2 unassigned = 18)", () => {
  const { Marcus, Priya, Ava, Jonah } = stylistToday;
  assert.equal(Marcus + Priya + Ava + Jonah, 16);
  assert.equal(stylistTodayTotal, 16);
  assert.equal(stylistTodayTotal + 2, todayBookings.total);
});

test("7 · Hours 6 days × 11 hrs = 66/week", () => {
  assert.equal(6 * 11, 66);
  assert.equal(business.hoursPerWeek, 66);
  assert.equal(business.hours, "Tue–Sun, 9 am to 8 pm");
});

test("8 · Lookbook images = 14", () => {
  assert.equal(lookbook.length, 14);
  assert.equal(new Set(lookbook.map((l) => l.stem)).size, 14);
});

test("9 · FAQ = 6", () => {
  assert.equal(faqs.length, 6);
  assert.deepEqual(
    faqs.map((f) => f.id),
    ["q1", "q2", "q3", "q4", "q5", "q6"],
  );
});

test("10 · Why 4 / Visit 4 / Reviewers 7 (4 featured cycle) / Featured stylists 4", () => {
  assert.equal(whyScissor.length, 4);
  assert.equal(visitSteps.length, 4);
  assert.equal(reviews.length, 7);
  assert.equal(stylists.length, 4);
  assert.equal(reviews.filter((r) => r.featured).length, 4);
  assert.equal(business.rating, 4.9);
});

test("11 · Daniel spend 5650+6900 = ৳12,550", () => {
  assert.equal(danielSpend.skinFade + danielSpend.beardCombo, 12550);
  assert.equal(danielSpend.total, 12550);
});

test("12 · Board count 1+12+15+3 = 31", () => {
  const { designSystem, public: pub, admin, mobile, total } = boardCount;
  assert.equal(designSystem + pub + admin + mobile, 31);
  assert.equal(total, 31);
});

test("Cuts order is Signature, Skin fade, Long cut, Kids cut", () => {
  assert.deepEqual(
    cuts.map((s) => s.name),
    ["Signature cut", "Skin fade", "Long cut and blow dry", "Kids cut"],
  );
});

// Reviews: the featured cycle runs in seed order Sofia → Kwame → Leah
// → Daniel, starting at Sofia, while the avatar row renders the fixed
// display order Daniel, Sofia, Kwame, Leah (cycle indices [3, 0, 1, 2]).
test("reviews cycle Sofia first, avatar row Daniel first", () => {
  assert.deepEqual(
    reviews.filter((r) => r.featured).map((r) => r.name),
    ["Sofia Russo", "Kwame Asante", "Leah Martin", "Daniel Okafor"],
  );
  const src = readFileSync(
    join(fileURLToPath(new URL("..", import.meta.url)), "components", "public", "reviews.tsx"),
    "utf8",
  );
  assert.ok(
    src.includes("const AVATAR_ORDER = [3, 0, 1, 2]"),
    "avatar row must render Daniel, Sofia, Kwame, Leah",
  );
});

// The accordions keep their open state local — no ?open-service= or
// ?open-question= sync (removed in fix pass #3).
test("services + faq accordions do not sync to the URL", () => {
  const repo = fileURLToPath(new URL("..", import.meta.url));
  for (const file of ["components/public/services.tsx", "components/public/faq.tsx"]) {
    const src = readFileSync(join(repo, file), "utf8");
    for (const banned of ["open-service", "open-question", "replaceState", "URLSearchParams"]) {
      assert.ok(!src.includes(banned), `${file} must not contain ${banned}`);
    }
  }
});

test("combo vs single price — both kept, never 'fixed'", () => {
  const skinFade = cuts.find((s) => s.name === "Skin fade");
  assert.equal(skinFade?.price, 5650);
  assert.equal(mostBooked.priceFrom, 6900);
  assert.notEqual(skinFade?.price, mostBooked.priceFrom);
});

test("placeholder phone kept verbatim", () => {
  assert.equal(business.phone, "(718) 555 0147");
});

test("hero crossfade — 3 photos, order blow-dry → floor → fade", () => {
  assert.equal(heroPhotos.length, 3);
  assert.deepEqual(heroRotation, [0, 1, 2]);
  assert.deepEqual(
    heroPhotos.map((p) => p.stem),
    ["h1-blowdry.webp", "h2-floor.webp", "h3-fade.webp"],
  );
  assert.equal(new Set(heroPhotos.map((p) => p.stem)).size, 3);
});

test("stylists carry the original's real titles + specialties", () => {
  const byName = new Map(stylists.map((s) => [s.name, s]));
  assert.deepEqual(
    [...byName.values()].map((s) => [s.name, s.role, s.specialty]),
    [
      ["Priya Shah", "Senior stylist", "Long layers and blow dries"],
      ["Jonah Kim", "Barber and stylist", "Textured crops and curls"],
      ["Ava Laurent", "Colour director", "Balayage and lived in colour"],
      ["Marcus Reid", "Senior barber", "Skin fades and beard sculpts"],
    ],
  );
});

// Accordion (PUB-03): 5 cards in order, Balayage (index 2) open by
// default, each with a real cover photo on disk — a missing photo would
// leave a card with no image to cover with.
test("accordion — 5 services in order, each with a cover photo file", () => {
  assert.deepEqual(
    aboutServices.map((s) => s.name),
    ["Skin fade", "Curls", "Balayage", "Beard", "Long layers"],
  );
  const repo = fileURLToPath(new URL("..", import.meta.url));
  for (const service of aboutServices) {
    assert.ok(service.line.length > 0, `${service.name} needs a line`);
    assert.ok(
      existsSync(join(repo, "public", "photos", photo(service.photo).replace("/photos/", ""))),
      `missing cover photo public${photo(service.photo)}`,
    );
  }
});

// Hero rotator: the 3 photos must be high-res enough for a full-bleed
// 1440px hero — the old 600–800px files looked soft and were replaced
// with the original's own 2752px files (same subjects, same order).
test("hero photos are at least 1600px wide", async () => {
  const { readFile } = await import("node:fs/promises");
  for (const { stem } of heroPhotos) {
    const buf = await readFile(join(fileURLToPath(new URL("..", import.meta.url)), "public", "photos", stem));
    assert.equal(buf.subarray(0, 4).toString(), "RIFF", `${stem} is not a RIFF file`);
    assert.equal(buf.subarray(8, 12).toString(), "WEBP", `${stem} is not WebP`);
    const chunk = buf.subarray(12, 16).toString();
    let w = 0;
    if (chunk === "VP8X") {
      // Extended: canvas width − 1, 24-bit LE at offset 24.
      w = buf.readUIntLE(24, 3) + 1;
    } else if (chunk === "VP8L") {
      // Lossless: width − 1, low 14 bits of the LE uint32 at offset 21.
      w = (buf.readUInt32LE(21) & 0x3fff) + 1;
    } else if (chunk === "VP8 ") {
      // Lossy: width, 14 bits LE at offset 26.
      w = buf.readUInt16LE(26) & 0x3fff;
    } else {
      throw new Error(`${stem} has an unknown WebP chunk ${chunk}`);
    }
    assert.ok(w >= 1600, `${stem} is only ${w}px wide`);
  }
});

// BDT conversion (Sir's decision, 28 Nov 2026): original USD × $1 = ৳125.30,
// rounded to the nearest ৳50. The subtotals are the SUMS of the rounded
// line items — Cuts ৳28,850 and all-16 ৳156,650, not the unrounded-sum
// roundings 28,800 / 90,200.
test("BDT conversion table — $1 = ৳125.30, nearest ৳50", () => {
  assert.deepEqual(
    [45, 65, 85, 35, 140, 220, 75, 55].map(toBdt),
    [5650, 8150, 10650, 4400, 17550, 27550, 9400, 6900],
  );
  assert.deepEqual(
    [35, 50, 25, 70, 45, 180, 60, 65].map(toBdt),
    [4400, 6250, 3150, 8750, 5650, 22550, 7500, 8150],
  );
  assert.equal(taka(5650), "৳5,650");
  assert.equal(taka(1060050), "৳1,060,050");
  assert.equal(taka(156650), "৳156,650");
});

// Research locks (research-original.md): the original's exact copy that
// the components render — if any of these change, the clone drifts.
test("research — service categories, chips, intros, covers", () => {
  assert.deepEqual(Object.keys(serviceCategoryMeta), ["Cuts", "Colour", "Grooming", "Care"]);
  assert.deepEqual(serviceCategoryMeta.Cuts.chips, ["Fades", "Crops", "Long layers"]);
  assert.deepEqual(serviceCategoryMeta.Colour.chips, ["Balayage", "Gloss", "Grey blending"]);
  assert.deepEqual(serviceCategoryMeta.Grooming.chips, ["Beard", "Shave", "Line up"]);
  assert.deepEqual(serviceCategoryMeta.Care.chips, ["Gloss", "Keratin", "Scalp"]);
  assert.equal(serviceCategoryMeta.Cuts.photo, "cov-cuts.webp");
  assert.equal(serviceCategoryMeta.Colour.photo, "cov-colour.webp");
  assert.equal(serviceCategoryMeta.Grooming.photo, "cov-grooming.webp");
  assert.equal(serviceCategoryMeta.Care.photo, "cov-care.webp");
  assert.equal(
    cuts.find((s) => s.name === "Long cut and blow dry")?.description,
    "For hair past the shoulders, shaped and finished with a round brush.",
  );
});

test("research — reviews: Sofia first, 4 featured, 7 pills in DOM order", () => {
  assert.deepEqual(
    reviews.filter((r) => r.featured).map((r) => r.name),
    ["Sofia Russo", "Kwame Asante", "Leah Martin", "Daniel Okafor"],
  );
  assert.equal(reviews.length, 7);
  assert.deepEqual(
    reviewPills.map((p) => p.name),
    ["Daniel O.", "Sofia R.", "Priya K.", "Kwame A.", "Leah M.", "Tom H.", "Mina L."],
  );
  assert.equal(reviewPills[0].title, "Best fade in Brooklyn");
  assert.equal(
    reviews.find((r) => r.name === "Sofia Russo")?.quote,
    "Ava listened, mixed, tested and nailed it. My balayage still looks soft three months later.",
  );
});

test("research — transformations: 3 cases, exact times + stylist credits", () => {
  assert.deepEqual(
    transformationCases.map((c) => [c.tab, c.time, c.stylist]),
    [
      ["Skin fade and beard", "70 min", "Marcus, senior barber"],
      ["Brunette to soft blonde", "3 hrs 30 min", "Ana, colour director"],
      ["Curl reshape", "90 min", "Theo, curl specialist"],
    ],
  );
  assert.equal(transformationCases[1].before, "ba2-b.webp");
  assert.equal(transformationCases[1].after, "ba2-a.webp");
  assert.equal(transformationCases[2].before, "ba3-a.webp");
  assert.equal(transformationCases[2].after, "ba3-b.webp");
});

test("research — lookbook: 14 exact labels in DOM order", () => {
  assert.deepEqual(
    lookbook.map((l) => l.label),
    [
      "Textured crop with a soft fade",
      "Long balayage waves",
      "Skin fade with a sharp line up",
      "Glossy chestnut bob",
      "Sculpted beard and taper",
      "Natural curls shaped with a dry cut",
      "Short textured pixie cut",
      "Classic side part with natural grey",
      "Sleek silk press on long hair",
      "Kids cut with a neat side part",
      "Copper colour melt in shoulder length hair",
      "Slick back with a high fade",
      "Layered shag with curtain bangs",
      "Loose romantic braids for an event",
    ],
  );
});

test("research — about page: Nadia, 4 promises, 5 space photos", () => {
  assert.equal(aboutPage.founderSignoff, "Nadia Clarke, founder");
  assert.equal(aboutPage.promises.length, 4);
  assert.deepEqual(
    aboutPage.promises.map((p) => p.title),
    [
      "Priced by time, never by gender",
      "Consultation first",
      "Every texture, every person",
      "Care beyond the chair",
    ],
  );
  assert.deepEqual(
    aboutPage.spacePhotos.map((p) => p.label),
    ["The barber floor", "The colour bar", "Wash lounge", "Product shelf", "Reception"],
  );
  assert.equal(aboutPage.heroPhoto, "ab-hero.webp");
});

test("research — add-ons: 6, /services only", () => {
  assert.equal(addOns.length, 6);
  assert.deepEqual(
    addOns.map((a) => [a.name, a.price]),
    [
      ["Scalp massage", 1900],
      ["Gloss top up", 3150],
      ["Beard oil finish", 1250],
      ["Brow tidy", 1500],
      ["Deep condition", 2500],
      ["Hair design", 1900],
    ],
  );
});
