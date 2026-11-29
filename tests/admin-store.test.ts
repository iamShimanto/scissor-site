// Admin store tests — run with `npm test` (node --test, no extra deps).
// Uses a throwaway JSON file via SCISSOR_ADMIN_DATA_FILE so the real
// data/admin.json is never touched.

import { afterEach, beforeEach, describe, test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
// @ts-expect-error TS5097 — the .ts extension is required for Node's
// type-stripping test runner; Next resolves the same path fine.
import { addToResource, getAdminData, patchResource, removeFromResource } from "../lib/admin-store.ts";
// @ts-expect-error TS5097 — same as above.
import { formatDuration, seedAdminData } from "../lib/admin-data.ts";

const tmpFile = join(tmpdir(), `scissor-admin-test-${process.pid}.json`);

beforeEach(() => {
  process.env.SCISSOR_ADMIN_DATA_FILE = tmpFile;
  if (existsSync(tmpFile)) rmSync(tmpFile);
});

afterEach(() => {
  if (existsSync(tmpFile)) rmSync(tmpFile);
});

describe("seed sums (FULL-PLAN.md arithmetic)", () => {
  test("week revenue Mon–Sun sums to ৳10,60,050", () => {
    const data = seedAdminData();
    const total = data.weekRevenue.reduce((sum, d) => sum + d.amount, 0);
    assert.equal(total, 1060050);
    assert.deepEqual(
      data.weekRevenue.map((d) => d.amount),
      [147850, 165400, 155350, 182950, 161650, 160900, 85950],
    );
  });

  test("today is 18 bookings = 7 Confirmed + 5 Completed + 4 Pending + 1 Cancelled + 1 No-show", () => {
    const data = seedAdminData();
    const count = (status: string) => data.bookings.filter((b) => b.status === status).length;
    assert.equal(data.bookings.length, 18);
    assert.equal(count("Confirmed"), 7);
    assert.equal(count("Completed"), 5);
    assert.equal(count("Pending"), 4);
    assert.equal(count("Cancelled"), 1);
    assert.equal(count("No-show"), 1);
  });

  test("Daniel Okafor spend is ৳12,550 = ৳5,650 + ৳6,900", () => {
    const data = seedAdminData();
    const daniel = data.customers.find((c) => c.name === "Daniel Okafor");
    assert.ok(daniel);
    assert.equal(daniel.spend, 12550);
    assert.equal(5650 + 6900, daniel.spend);
    assert.equal(daniel.visits, 2);
  });

  test("stylist leaderboard is 5+4+4+3 = 16 of 18, services subtotal ৳90,250", () => {
    const data = seedAdminData();
    const leader = data.stylists.reduce((sum, s) => sum + s.todayBookings, 0);
    assert.equal(leader, 16);
    const cuts = data.services.filter((s) => s.category === "Cuts").reduce((n, s) => n + s.price, 0);
    const colour = data.services.filter((s) => s.category === "Colour").reduce((n, s) => n + s.price, 0);
    assert.equal(cuts, 28850);
    assert.equal(colour, 61400);
    assert.equal(cuts + colour, 90250);
    assert.equal(data.lookbook.length, 14);
    assert.equal(data.reviews.length, 7);
    assert.equal(data.content.faqs.length, 6);
    assert.equal(data.media.length, 12);
  });

  test("stylists carry the original's real titles + specialties (same as lib/data.ts)", () => {
    const data = seedAdminData();
    const byName = new Map(data.stylists.map((s) => [s.name, s]));
    assert.deepEqual(
      [...byName.values()]
        .sort((a, b) => a.name.localeCompare(b.name))
        .map((s) => [s.name, s.role, s.specialty]),
      [
        ["Ava Laurent", "Colour director", "Balayage and lived in colour"],
        ["Jonah Kim", "Barber and stylist", "Textured crops and curls"],
        ["Marcus Reid", "Senior barber", "Skin fades and beard sculpts"],
        ["Priya Shah", "Senior stylist", "Long layers and blow dries"],
      ],
    );
  });
});

describe("JSON store persistence", () => {
  test("a PATCH round-trip persists to disk and re-reads", () => {
    const before = getAdminData();
    const balayage = before.services.find((s) => s.name === "Balayage");
    assert.ok(balayage);
    assert.equal(balayage.price, 27550);

    const next = before.services.map((s) =>
      s.id === balayage.id ? { ...s, price: 28000 } : s,
    );
    patchResource("services", { services: next }, "test price change");

    const after = getAdminData();
    assert.equal(after.services.find((s) => s.name === "Balayage")?.price, 28000);

    // Put it back so the store is clean for the next test.
    const restored = after.services.map((s) =>
      s.id === balayage.id ? { ...s, price: 27550 } : s,
    );
    patchResource("services", { services: restored });
    assert.equal(getAdminData().services.find((s) => s.name === "Balayage")?.price, 27550);
  });

  test("add + remove round-trips through the file", () => {
    addToResource("admins", { name: "T. Test", email: "t@test.com", role: "Manager", status: "Invited" });
    assert.equal(getAdminData().admins.length, 4);
    const added = getAdminData().admins.find((a) => a.name === "T. Test");
    assert.ok(added);
    removeFromResource("admins", added.id);
    assert.equal(getAdminData().admins.length, 3);
  });
});

describe("validation", () => {
  test("rejects a bad service price (zero, negative, non-number)", () => {
    const data = getAdminData();
    const bad = (price: unknown) =>
      data.services.map((s, i) => (i === 0 ? { ...s, price } : s));
    assert.throws(() => patchResource("services", { services: bad(0) }), /greater than 0/);
    assert.throws(() => patchResource("services", { services: bad(-20) }), /greater than 0/);
    assert.throws(() => patchResource("services", { services: bad("free") }), /greater than 0/);
  });

  test("rejects a service with no name and a booking with a bad status", () => {
    const data = getAdminData();
    const noName = data.services.map((s, i) => (i === 0 ? { ...s, name: "  " } : s));
    assert.throws(() => patchResource("services", { services: noName }), /name is required/);
    const badStatus = data.bookings.map((b, i) => (i === 0 ? { ...b, status: "Maybe" } : b));
    assert.throws(
      () => patchResource("bookings", { bookings: badStatus }),
      /not a valid booking status/,
    );
  });

  test("rejects an admin invite with a bad email", () => {
    assert.throws(
      () => addToResource("admins", { name: "X", email: "not-an-email", role: "Manager" }),
      /valid email address/,
    );
  });
});

describe("formatDuration", () => {
  test("non-exact hours render as plain minutes (75 min, not 1 hr 15 min)", () => {
    assert.equal(formatDuration(75), "75 min");
    assert.equal(formatDuration(90), "90 min");
    assert.equal(formatDuration(210), "210 min");
  });

  test("exact hours keep the hour form", () => {
    assert.equal(formatDuration(40), "40 min");
    assert.equal(formatDuration(60), "1 hr");
    assert.equal(formatDuration(120), "2 hrs");
    assert.equal(formatDuration(180), "3 hrs");
  });
});
