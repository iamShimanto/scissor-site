// Arithmetic checks for the public site, mirroring VERIFY.md §4 (12/12).
// Run with: npm test   (node --test, no test framework needed)
import test from "node:test";
import assert from "node:assert/strict";
import {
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

const sum = (ns: number[]) => ns.reduce((a, b) => a + b, 0);

test("1 · Cuts 45+75+85+35 = $240", () => {
  assert.equal(sum(cuts.map((s) => s.price)), 240);
  assert.equal(cutsSubtotal, 240);
});

test("2 · Colour 140+220+75+55 = $490", () => {
  assert.equal(sum(colour.map((s) => s.price)), 490);
  assert.equal(colourSubtotal, 490);
});

test("3 · All services 240+490 = $730", () => {
  assert.equal(allServicesSubtotal, 730);
  assert.equal(cuts.length + colour.length, 8);
});

test("4 · Today bookings 7+5+4+1+1 = 18", () => {
  const { confirmed, completed, pending, cancelled, noShow, total } = todayBookings;
  assert.equal(confirmed + completed + pending + cancelled + noShow, 18);
  assert.equal(total, 18);
  assert.equal(pending, pendingRequests);
  assert.equal(todayRevenue, 1284);
});

test("5 · Week revenue 1180+1320+1240+1460+1290+1284+686 = $8,460", () => {
  assert.equal(weekRevenue.length, 7);
  assert.equal(sum(weekRevenue), 8460);
  assert.equal(weekRevenueTotal, 8460);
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

test("11 · Daniel spend 45+55 = $100", () => {
  assert.equal(danielSpend.skinFade + danielSpend.beardCombo, 100);
  assert.equal(danielSpend.total, 100);
});

test("12 · Board count 1+12+15+3 = 31", () => {
  const { designSystem, public: pub, admin, mobile, total } = boardCount;
  assert.equal(designSystem + pub + admin + mobile, 31);
  assert.equal(total, 31);
});

test("combo vs single price — both kept, never 'fixed'", () => {
  const skinFade = cuts.find((s) => s.name === "Skin fade");
  assert.equal(skinFade?.price, 45);
  assert.equal(mostBooked.priceFrom, 55);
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
