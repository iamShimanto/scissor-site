// Arithmetic checks for the public site, mirroring VERIFY.md §4 (12/12).
// Run with: npm test   (node --test, no test framework needed)
import test from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import {
  aboutServices,
  allServicesSubtotal,
  boardCount,
  business,
  colour,
  colourSubtotal,
  cuts,
  cutsSubtotal,
  danielSpend,
  faqs,
  lookbook,
  mostBooked,
  pendingRequests,
  reviews,
  stylistToday,
  stylistTodayTotal,
  stylists,
  todayBookings,
  todayRevenue,
  visitSteps,
  weekRevenue,
  weekRevenueTotal,
  whyScissor,
} from "../lib/data.ts";
import { heroPhotos, heroRotation } from "../lib/photos.ts";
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

test("3 · All services 28850+61400 = ৳90,250", () => {
  assert.equal(allServicesSubtotal, 90250);
  assert.equal(cuts.length + colour.length, 8);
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

test("10 · Why 4 / Visit 4 / Reviewers 7 / Featured stylists 4", () => {
  assert.equal(whyScissor.length, 4);
  assert.equal(visitSteps.length, 4);
  assert.equal(reviews.length, 7);
  assert.equal(stylists.length, 4);
  assert.equal(reviews.filter((r) => r.featured).length, 1);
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

test("combo vs single price — both kept, never 'fixed'", () => {
  const skinFade = cuts.find((s) => s.name === "Skin fade");
  assert.equal(skinFade?.price, 5650);
  assert.equal(mostBooked.priceFrom, 6900);
  assert.notEqual(skinFade?.price, mostBooked.priceFrom);
});

test("placeholder phone kept verbatim", () => {
  assert.equal(business.phone, "(718) 555 0147");
});

test("hero crossfade — 3 photos, order 1→3→2", () => {
  assert.equal(heroPhotos.length, 3);
  assert.deepEqual(heroRotation, [0, 2, 1]);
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

// Accordion (PUB-03): 5 cards in order, each with a real cover photo on
// disk — a missing photo would leave a card with no image to cover with.
test("accordion — 5 services in order, each with a cover photo file", () => {
  assert.deepEqual(
    aboutServices.map((s) => s.name),
    ["Curls", "Fades", "Colour", "Beard", "Kids"],
  );
  const repo = fileURLToPath(new URL("..", import.meta.url));
  for (const service of aboutServices) {
    assert.ok(service.line.length > 0, `${service.name} needs a line`);
    assert.ok(
      existsSync(join(repo, "public", "photos", `${service.photo}.jpg`)),
      `missing cover photo public/photos/${service.photo}.jpg`,
    );
  }
});

// Hero rotator: the 3 photos must be high-res enough for a full-bleed
// 1440px hero — the old 600–800px files looked soft and were replaced
// with ~1920px versions (same subjects, same order).
test("hero photos are at least 1600px wide", async () => {
  const { readFile } = await import("node:fs/promises");
  for (const { stem } of heroPhotos) {
    const buf = await readFile(join(fileURLToPath(new URL("..", import.meta.url)), "public", "photos", `${stem}.jpg`));
    let w = 0;
    for (let i = 0; i < buf.length - 9; i++) {
      if (buf[i] === 0xff && (buf[i + 1] === 0xc0 || buf[i + 1] === 0xc2)) {
        w = buf.readUInt16BE(i + 7);
        break;
      }
    }
    assert.ok(w >= 1600, `${stem}.jpg is only ${w}px wide`);
  }
});

// BDT conversion (Sir's decision, 28 Nov 2026): original USD × $1 = ৳125.30,
// rounded to the nearest ৳50. The subtotals are the SUMS of the rounded
// line items — Cuts ৳28,850 and all-8 ৳90,250, not the unrounded-sum
// roundings 28,800 / 90,200.
test("BDT conversion table — $1 = ৳125.30, nearest ৳50", () => {
  assert.deepEqual(
    [45, 65, 85, 35, 140, 220, 75, 55].map(toBdt),
    [5650, 8150, 10650, 4400, 17550, 27550, 9400, 6900],
  );
  assert.equal(taka(5650), "৳5,650");
  assert.equal(taka(1060050), "৳1,060,050");
  assert.equal(taka(90250), "৳90,250");
});
