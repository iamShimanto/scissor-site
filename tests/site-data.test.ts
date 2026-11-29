// Single source of truth — the public site reads the ADMIN STORE, not
// the static seed. This is the lock for the gap Sir found on 28 Nov 2026:
// an admin price change went to data/admin.json while the public menu
// read lib/data.ts, so the public site never moved.
//
// The store path is overridden per test through SCISSOR_ADMIN_DATA_FILE
// (see lib/admin-store.ts adminDataFile) — the real data/admin.json seed
// is never touched. Each test writes a scratch store, reads the public
// site data through getSiteData(), and deletes the scratch file after.
import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
// @ts-expect-error TS5097 — the .ts extension is required for Node's type-stripping test runner; Next resolves the same path fine.
import { getSiteData } from "../lib/site-data.ts";
// @ts-expect-error TS5097 — same as above.
import { getAdminData, type AdminData } from "../lib/admin-store.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const repo = join(here, "..");
const seedStore: AdminData = JSON.parse(
  readFileSync(join(repo, "data", "admin.json"), "utf8"),
);

function scratchStore(mutator: (store: AdminData) => void): string {
  const file = join(here, `.scratch-${process.pid}-${Math.random().toString(36).slice(2)}.json`);
  const copy: AdminData = JSON.parse(JSON.stringify(seedStore));
  mutator(copy);
  writeFileSync(file, JSON.stringify(copy, null, 2) + "\n", "utf8");
  process.env.SCISSOR_ADMIN_DATA_FILE = file;
  return file;
}

function cleanup(file: string) {
  delete process.env.SCISSOR_ADMIN_DATA_FILE;
  if (existsSync(file)) rmSync(file);
}

test("public prices follow the store, not the seed", () => {
  const file = scratchStore((store) => {
    const skinFade = store.services.find((s) => s.name === "Skin fade");
    assert.ok(skinFade, "seed store must carry a Skin fade service");
    skinFade.price = 9999;
  });
  try {
    const site = getSiteData();
    const skinFade = site.services.cuts.find((s) => s.name === "Skin fade");
    assert.equal(skinFade?.price, 9999);
    // The store itself agrees — the proof is that site data == store.
    assert.equal(getAdminData().services.find((s) => s.name === "Skin fade")?.price, 9999);
  } finally {
    cleanup(file);
  }
});

test("public prices fall back to the seed when the store has no services", () => {
  const file = scratchStore((store) => {
    store.services = [];
  });
  try {
    const site = getSiteData();
    assert.equal(site.services.cuts.length, 4);
    assert.equal(site.services.cuts[0].name, "Signature cut");
    assert.equal(site.services.cuts[0].price, 8150);
  } finally {
    cleanup(file);
  }
});

test("public menu sorts Cuts by canonical seed order, not store order", () => {
  const file = scratchStore((store) => {
    // Whatever order the store holds, the public menu shows the seed
    // order (Signature first) — reverse the Cuts rows to prove it.
    const cutsRows = store.services.filter((s) => s.category === "Cuts");
    store.services = [
      ...store.services.filter((s) => s.category !== "Cuts"),
      ...[...cutsRows].reverse(),
    ];
  });
  try {
    const site = getSiteData();
    assert.deepEqual(
      site.services.cuts.map((s) => s.name),
      ["Signature cut", "Skin fade", "Long cut and blow dry", "Kids cut"],
    );
    // ...and the Long cut reads "75 min", not "1 hr 15 min".
    assert.equal(
      site.services.cuts.find((s) => s.name === "Long cut and blow dry")?.duration,
      "75 min",
    );
  } finally {
    cleanup(file);
  }
});

test("reviews keep the seed cycle order even when the store reorders them", () => {
  const file = scratchStore((store) => {
    store.reviews.reverse();
  });
  try {
    const site = getSiteData();
    assert.deepEqual(
      site.reviews.filter((r) => r.featured).map((r) => r.name),
      ["Sofia Russo", "Kwame Asante", "Leah Martin", "Daniel Okafor"],
    );
  } finally {
    cleanup(file);
  }
});

test("mostBooked is null when the admin disables it", () => {
  const file = scratchStore((store) => {
    store.mostBooked.enabled = false;
  });
  try {
    assert.equal(getSiteData().mostBooked, null);
  } finally {
    cleanup(file);
  }
});

test("public reviews are the four featured reviewers, Sofia first", () => {
  const site = getSiteData();
  assert.equal(site.reviews.filter((r) => r.featured).length, 4);
  assert.deepEqual(
    site.reviews.filter((r) => r.featured).map((r) => r.name),
    ["Sofia Russo", "Kwame Asante", "Leah Martin", "Daniel Okafor"],
  );
});

test("public lookbook carries all 14 looks", () => {
  assert.equal(getSiteData().lookbook.length, 14);
});

test("public review pills are the 7 short titles in DOM order", () => {
  const site = getSiteData();
  assert.equal(site.reviewPills.length, 7);
  assert.deepEqual(
    site.reviewPills.map((p) => p.name),
    ["Daniel O.", "Sofia R.", "Priya K.", "Kwame A.", "Leah M.", "Tom H.", "Mina L."],
  );
  assert.equal(site.reviewPills[0].title, "Best fade in Brooklyn");
});

test("public add-ons are the 6 /services extras", () => {
  const site = getSiteData();
  assert.equal(site.addOns.length, 6);
  assert.deepEqual(
    site.addOns.map((a) => a.name),
    [
      "Scalp massage",
      "Gloss top up",
      "Beard oil finish",
      "Brow tidy",
      "Deep condition",
      "Hair design",
    ],
  );
  assert.equal(site.addOns[0].price, 1900);
});

test("public transformations default to the skin-fade case first in the cycle", () => {
  const site = getSiteData();
  assert.equal(site.transformations.length, 3);
  assert.match(site.transformations[0].service, /skin fade/i);
  assert.equal(site.transformations[0].stylist, "Marcus, senior barber");
  assert.equal(site.transformations[0].time, "70 min");
  // The original's display strings are design copy, reproduced as-is —
  // including the two stylists who appear nowhere else on the site.
  assert.equal(site.transformations[1].time, "3 hrs 30 min");
  assert.equal(site.transformations[1].stylist, "Ana, colour director");
  assert.equal(site.transformations[2].time, "90 min");
  assert.equal(site.transformations[2].stylist, "Theo, curl specialist");
});

test("public services are all 16 across the four categories", () => {
  const site = getSiteData();
  assert.equal(site.services.cuts.length, 4);
  assert.equal(site.services.colour.length, 4);
  assert.equal(site.services.grooming.length, 4);
  assert.equal(site.services.care.length, 4);
  const total = [...site.services.cuts, ...site.services.colour, ...site.services.grooming, ...site.services.care].reduce(
    (sum, s) => sum + s.price,
    0,
  );
  assert.equal(total, 156650);
});

test("public about page carries Nadia's story", () => {
  const site = getSiteData();
  assert.equal(site.aboutPage.founderSignoff, "Nadia Clarke, founder");
  assert.equal(site.aboutPage.promises.length, 4);
  assert.equal(site.aboutPage.spacePhotos.length, 5);
});
