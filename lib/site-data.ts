// Public site data — the single source of truth.
//
// The admin store (data/admin.json, via lib/admin-store.ts) is what the
// public pages read. lib/data.ts is only the SEED: the values the store
// was first filled from, and the fallback when a store field is missing
// (e.g. a store file written before that field existed — the store merge
// is shallow, so a new seed field does not appear in an old file until
// it is re-seeded).
//
// That is the fix for the gap Sir found on 28 Nov 2026: an admin price
// change went to the store while the public menu read static lib/data.ts,
// so the public site never moved. Now a price saved in /admin shows on
// the public site on the next request — no rebuild, no redeploy.
//
// SERVER-ONLY: getAdminData reads the JSON file with node:fs, so this
// module must never be imported by a client component. Server pages call
// getSiteData() and pass the result down as props.

// @ts-expect-error TS5097 — the .ts extension is required for Node's type-stripping test runner; Next resolves the same path fine.
import { getAdminData } from "./admin-store.ts";
// @ts-expect-error TS5097 — same as above.
import { formatDuration, type AdminData } from "./admin-data.ts";
import {
  aboutPage as aboutPageSeed,
  aboutServices,
  addOns as addOnsSeed,
  business as businessSeed,
  cuts as cutsSeed,
  colour as colourSeed,
  care as careSeed,
  faqs as faqsSeed,
  grooming as groomingSeed,
  lookbook as lookbookSeed,
  mostBooked as mostBookedSeed,
  reviewPills as reviewPillsSeed,
  reviews as reviewsSeed,
  serviceMarquee,
  stylists as stylistsSeed,
  transformationCases as transformationSeed,
  visitSteps as visitSeed,
  whyScissor as whySeed,
  type Faq,
  type Look,
  type Review,
  type Service,
  type Stylist,
  type TransformationCase,
  // @ts-expect-error TS5097 — same as above; the error lands on the `from` line below.
} from "./data.ts";
// @ts-expect-error TS5097 — same as above.
import { taka } from "./money.ts";

/** "/photos/<file>" → "<file>" (the public components take stems, and
 * photo() re-adds the /photos/ prefix — stems keep their extension,
 * e.g. "sty-priya.webp", so old ".jpg" store paths still work too). */
function stemOf(path: string): string {
  return path.replace(/^\/photos\//, "");
}

function servicesOf(store: AdminData, category: string, seed: Service[]): Service[] {
  const rows = store.services.filter((s) => s.category === category);
  if (rows.length === 0) return seed;
  // Descriptions live in the seed (lib/data.ts) — the admin edits
  // name/price/duration; the description follows the service by name.
  const descriptionByName = new Map(
    [...cutsSeed, ...colourSeed, ...groomingSeed, ...careSeed].map((s) => [s.name, s.description]),
  );
  // The live store keeps the order its rows were seeded in, which can be
  // older than the canonical seed order (Cuts is Signature first) — sort
  // each category by the seed order at read time so the public menu
  // always shows the canonical order. Services the seed does not know
  // keep their store order, after the known ones.
  const seedOrder = new Map(seed.map((s, i) => [s.name, i]));
  return rows
    .map((s) => ({
      name: s.name,
      price: s.price,
      duration: formatDuration(s.durationMinutes),
      description: descriptionByName.get(s.name),
    }))
    .sort((a, b) => (seedOrder.get(a.name) ?? seed.length) - (seedOrder.get(b.name) ?? seed.length));
}

export interface SiteBusiness {
  name: string;
  fullName: string;
  tagline: string;
  heroSubhead: string;
  address: string;
  shortAddress: string;
  hours: string;
  hoursShort: string;
  closedDay: string;
  walkIns: string;
  phone: string;
  email: string;
  mapsUrl: string;
  instagramUrl: string;
  rating: number;
  reviewCount: string;
  stylistsOnFloor: number;
  hoursPerWeek: number;
}

export interface SiteData {
  business: SiteBusiness;
  services: { cuts: Service[]; colour: Service[]; grooming: Service[]; care: Service[] };
  subtotals: { cuts: number; colour: number; grooming: number; care: number; all: number };
  mostBooked: typeof mostBookedSeed | null;
  stylists: Stylist[];
  reviews: Review[];
  reviewPills: typeof reviewPillsSeed;
  lookbook: Look[];
  transformations: TransformationCase[];
  faqs: Faq[];
  aboutText: string;
  aboutServices: typeof aboutServices;
  aboutPage: typeof aboutPageSeed;
  whyCards: { n: string; title: string; line: string; pills: string[]; photo: string }[];
  visitCards: { n: string; title: string; line: string; duration: string; photo: string }[];
  serviceMarquee: typeof serviceMarquee;
  addOns: typeof addOnsSeed;
}

/** Read the admin store and shape it for the public pages. */
export function getSiteData(): SiteData {
  const store = getAdminData();
  const seedByName = new Map(reviewsSeed.map((r) => [r.name, r]));

  const cuts = servicesOf(store, "Cuts", cutsSeed);
  const colour = servicesOf(store, "Colour", colourSeed);
  const grooming = servicesOf(store, "Grooming", groomingSeed);
  const care = servicesOf(store, "Care", careSeed);
  const sum = (list: Service[]) => list.reduce((n, s) => n + s.price, 0);

  const mostBooked = store.mostBooked?.enabled
    ? {
        name: store.mostBooked.name,
        duration: formatDuration(store.mostBooked.minutes),
        priceFrom: store.mostBooked.price,
        line: `${store.mostBooked.name}, ${formatDuration(store.mostBooked.minutes)}, from ${taka(store.mostBooked.price)}`,
        photo: mostBookedSeed.photo,
      }
    : null;

  // Reviews keep the seed order, so the featured cycle is always
  // Sofia → Kwame → Leah → Daniel no matter how the admin reorders the
  // store rows (the avatar row renders its own fixed display order).
  const seedReviewOrder = new Map(reviewsSeed.map((r, i) => [r.name, i]));
  const reviews: Review[] = store.reviews
    .map((r) => {
      const seed = seedByName.get(r.name);
      return {
        name: r.name,
        initial: r.name.charAt(0),
        short: r.short || seed?.short || r.quote,
        quote: r.quote || seed?.quote || "",
        service: r.service || seed?.service || "",
        featured: r.featured,
        photo: r.photo ? stemOf(r.photo) : seed?.photo,
      };
    })
    .sort(
      (a, b) =>
        (seedReviewOrder.get(a.name) ?? reviewsSeed.length) -
        (seedReviewOrder.get(b.name) ?? reviewsSeed.length),
    );

  // The time + stylist display strings are design copy ("90 min", not
  // "1 hr 30 min"; "Ana, colour director") — they come from the seed case
  // matched by tab name (the store's ids are t1/t2/t3; the seed's are
  // overgrown/brunette/curls). The store's minutes are the admin's
  // editable value; an admin-added case (no matching tab) falls back to
  // the formatted minutes and the stored stylist name.
  const seedCaseByTab = new Map(transformationSeed.map((c) => [c.tab, c]));
  const transformations: TransformationCase[] = store.transformations
    .filter((t) => t.active)
    .map((t) => {
      const seed = seedCaseByTab.get(t.tab);
      return {
        id: t.id,
        tab: t.tab || t.title,
        title: t.title,
        detail: t.detail || "",
        service: t.service,
        time: seed?.time ?? formatDuration(t.minutes),
        stylist: seed?.stylist ?? t.stylist,
        price: t.priceLabel,
        before: stemOf(t.before),
        after: stemOf(t.after),
      };
    });

  const lookbook: Look[] =
    store.lookbook.length > 0
      ? store.lookbook.map((item) => ({ stem: stemOf(item.photo), label: item.title }))
      : lookbookSeed;

  const faqs: Faq[] =
    store.content.faqs.length > 0
      ? store.content.faqs.map((f, i) => ({ id: `q${i + 1}`, question: f.question, answer: f.answer }))
      : faqsSeed;

  const whyCards =
    store.content.whyCards && store.content.whyCards.length > 0
      ? store.content.whyCards.map((c, i) => ({ n: String(i + 1).padStart(2, "0"), ...c }))
      : whySeed.map((w) => ({ ...w }));

  const visitCards =
    store.content.visitCards && store.content.visitCards.length > 0
      ? store.content.visitCards.map((c, i) => ({ n: String(i + 1).padStart(2, "0"), ...c }))
      : visitSeed.map((v) => ({ ...v }));

  const hours = store.content.hours || businessSeed.hoursShort;

  return {
    business: {
      ...businessSeed,
      tagline: store.content.heroHeadline || businessSeed.tagline,
      heroSubhead: store.content.heroSubhead || businessSeed.heroSubhead,
      address: store.content.address || businessSeed.address,
      phone: store.content.phone || businessSeed.phone,
      email: store.content.email || businessSeed.email,
      hours: hours.replace(/ · Closed Mondays$/, ""),
      hoursShort: hours,
      rating: store.stats.rating,
      reviewCount: store.stats.reviewCount,
    },
    services: { cuts, colour, grooming, care },
    subtotals: {
      cuts: sum(cuts),
      colour: sum(colour),
      grooming: sum(grooming),
      care: sum(care),
      all: sum(cuts) + sum(colour) + sum(grooming) + sum(care),
    },
    mostBooked,
    stylists:
      store.stylists.length > 0
        ? store.stylists.map((s) => {
            // Bios, taglines, experience and recent work are design copy
            // in the seed — the admin edits name/role/specialty/bookings;
            // the detail-page copy follows the stylist by name.
            const seed = stylistsSeed.find((x) => x.name === s.name);
            return {
              name: s.name,
              slug: seed?.slug ?? s.name.toLowerCase().replace(/[^a-z]+/g, "-"),
              role: s.role,
              specialty: s.specialty,
              experience: seed?.experience ?? "",
              tagline: seed?.tagline ?? "",
              bio: seed?.bio ?? "",
              recentWork: seed?.recentWork ?? [],
              bookingsToday: s.todayBookings,
              photo: stemOf(s.photo),
            };
          })
        : stylistsSeed,
    reviews,
    reviewPills: reviewPillsSeed,
    lookbook,
    transformations:
      transformations.length > 0 ? transformations : transformationSeed,
    faqs,
    aboutText: store.content.aboutText || "",
    aboutServices,
    aboutPage: aboutPageSeed,
    whyCards,
    visitCards,
    serviceMarquee,
    addOns: addOnsSeed,
  };
}
