// Canonical admin seed data for the Scissor Hair Studio admin.
// Every figure here comes from ~/workspace/scissor-penpot/FULL-PLAN.md
// (the same numbers the Penpot ADM-01..ADM-15 boards show) — never re-type
// a price or a count from memory. The public site's canonical data lives
// in lib/data.ts (same source, same figures): prices, stylist bookings,
// review quotes and FAQ answers must stay identical between the two
// files. This seed additionally carries the admin-only sample data
// (bookings, week revenue, customers, media, notifications, settings)
// that the public site does not need. If a shared figure changes, change
// it in BOTH files — that duplication is a known risk until the two
// seeds are merged into one source.
//
// PRICES ARE IN BDT (Sir's decision, 28 Nov 2026): the original USD menu
// converted at $1 = ৳125.30, rounded to the nearest ৳50 (see lib/money.ts).
// Durations are the ORIGINAL's — Skin fade 40 min, Signature cut 45 min.

export type BookingStatus =
  | "Confirmed"
  | "Completed"
  | "Pending"
  | "Cancelled"
  | "No-show";

export interface Booking {
  id: string;
  customer: string;
  service: string;
  stylist: string;
  time: string;
  price: number;
  status: BookingStatus;
}

export interface Service {
  id: string;
  name: string;
  price: number;
  durationMinutes: number;
  // The original's menu categories. Beard / Kids are board-era categories
  // kept for backwards compatibility with older store files.
  category: "Cuts" | "Colour" | "Grooming" | "Care" | "Beard" | "Kids";
}

export interface Stylist {
  id: string;
  name: string;
  role: string;
  specialty: string;
  experience: string;
  rating: number;
  todayBookings: number;
  photo: string;
}

export interface Customer {
  id: string;
  name: string;
  lastService: string;
  visits: number;
  // Spend is shown only where it is known from the boards. null renders
  // as "—" — other totals are never invented.
  spend: number | null;
  status: "Regular" | "New";
  photo: string | null;
}

export interface Transformation {
  id: string;
  title: string;
  // Tab label + detail line as shown on the public Transformations section.
  tab: string;
  detail: string;
  service: string;
  stylist: string;
  minutes: number;
  priceLabel: string;
  before: string;
  after: string;
  active: boolean;
}

export interface LookbookItem {
  id: string;
  title: string;
  category: "Fades" | "Colour" | "Beard" | "Curls";
  photo: string;
}

export interface Review {
  id: string;
  name: string;
  // Long quote — the one the public review switcher shows.
  quote: string;
  // Short quote — the pill in the review marquee + the admin list row.
  short: string;
  // "Skin fade with Marcus" — shown under the reviewer's name.
  service: string;
  // Reviewer portrait, /photos/<stem>.jpg, or null (initial tile).
  photo: string | null;
  stars: number;
  featured: boolean;
  visible: boolean;
}

export interface Faq {
  question: string;
  answer: string;
}

export interface AdminData {
  stats: {
    todayBookings: number;
    todayRevenue: number;
    pendingRequests: number;
    rating: number;
    reviewCount: string;
  };
  weekRevenue: { day: string; amount: number }[];
  topServices: { name: string; booked: number }[];
  bookings: Booking[];
  weekSchedule: { day: string; time: string; name: string }[];
  services: Service[];
  mostBooked: { name: string; minutes: number; price: number; enabled: boolean };
  stylists: Stylist[];
  customers: Customer[];
  transformations: Transformation[];
  lookbook: LookbookItem[];
  reviews: Review[];
  content: {
    heroHeadline: string;
    heroSubhead: string;
    heroPhoto: string;
    aboutText: string;
    whyCards: { title: string; line: string; pills: string[]; photo: string }[];
    visitCards: { title: string; line: string; duration: string; photo: string }[];
    faqs: Faq[];
    address: string;
    phone: string;
    email: string;
    hours: string;
  };
  offers: {
    title: string;
    code: string;
    ends: string;
    active: boolean;
    closedDays: { date: string; label: string }[];
    slotMinutes: number;
    bufferMinutes: number;
    cancellationPolicy: string;
  };
  seo: {
    pageTitle: string;
    metaDescription: string;
    ogImage: string;
    showFramerBadge: boolean;
  };
  roles: { name: string; access: string; people: number }[];
  admins: { id: string; name: string; role: string; status: string }[];
  media: { id: string; file: string; sizeKb: number; category: string; photo: string }[];
  notifications: {
    templates: { id: string; name: string; description: string; sms: boolean; email: boolean }[];
    log: { time: string; text: string; status: string }[];
  };
  settings: {
    businessName: string;
    address: string;
    phone: string;
    email: string;
    maintenance: boolean;
    lastBackup: string;
    activityLog: { time: string; text: string }[];
    health: { api: string; bookingForm: string; imagesBroken: number };
  };
}

// @ts-expect-error TS5097 — the .ts extension is required for Node's type-stripping test runner; Next resolves the same path fine.
import { taka } from "./money.ts";
// @ts-expect-error TS5097 — same as above.
import { photo } from "./photos.ts";
import {
  business,
  colour,
  cuts,
  danielSpend,
  faqs as publicFaqs,
  grooming,
  care,
  mostBooked as publicMostBooked,
  reviews as publicReviews,
  stylists as publicStylists,
  todayRevenue,
  transformationCases,
  visitSteps,
  weekRevenue as publicWeekRevenue,
  whyScissor,
  // @ts-expect-error TS5097 — the .ts extension is required for Node's type-stripping test runner; Next resolves the same path fine. The error lands on the `from` line below.
} from "./data.ts";

export function formatDuration(minutes: number): string {
  if (minutes < 60) return `${minutes} min`;
  if (minutes === 60) return "1 hr";
  if (minutes % 60 === 0) return `${minutes / 60} hrs`;
  // The original's menu writes non-exact hours as plain minutes
  // ("75 min", not "1 hr 15 min").
  return `${minutes} min`;
}

/** Inverse of formatDuration — "40 min" → 40, "2 hrs" → 120, "3 hrs 30 min" → 210. */
export function durationToMinutes(duration: string): number {
  const hours = duration.match(/(\d+)\s*hrs?/);
  const minutes = duration.match(/(\d+)\s*min/);
  if (!hours && !minutes) throw new Error(`cannot parse duration "${duration}"`);
  return (hours ? Number(hours[1]) * 60 : 0) + (minutes ? Number(minutes[1]) : 0);
}

export function money(amount: number): string {
  return taka(amount);
}

export function seedAdminData(): AdminData {
  return {
    stats: {
      todayBookings: 18,
      todayRevenue,
      pendingRequests: 4,
      rating: business.rating,
      reviewCount: business.reviewCount,
    },
    // Mon–Sun, kept in this order on purpose — derived from lib/data.ts,
    // so the public site and the admin can never drift apart.
    weekRevenue: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day, i) => ({
      day,
      amount: publicWeekRevenue[i],
    })),
    topServices: [
      { name: "Skin fade", booked: 6 },
      { name: "Balayage", booked: 3 },
      { name: "Signature cut", booked: 3 },
    ],
    bookings: [
      { id: "b01", customer: "Daniel Okafor", service: "Skin fade", stylist: "Marcus Reid", time: "9:00 am", price: 5650, status: "Confirmed" },
      { id: "b02", customer: "Mina L.", service: "Full colour", stylist: "Priya Shah", time: "9:30 am", price: 17550, status: "Confirmed" },
      { id: "b03", customer: "Sofia R.", service: "Balayage", stylist: "Priya Shah", time: "10:00 am", price: 27550, status: "Completed" },
      { id: "b04", customer: "Tom H.", service: "Skin fade", stylist: "Marcus Reid", time: "10:30 am", price: 5650, status: "Completed" },
      { id: "b05", customer: "Daniel Okafor", service: "Skin fade and beard", stylist: "Jonah Kim", time: "11:00 am", price: 6900, status: "Confirmed" },
      { id: "b06", customer: "Kwame A.", service: "Kids cut", stylist: "Ava Laurent", time: "11:30 am", price: 4400, status: "Pending" },
      { id: "b07", customer: "Leah M.", service: "Balayage", stylist: "Priya Shah", time: "12:00 pm", price: 27550, status: "Completed" },
      { id: "b08", customer: "Kwame A.", service: "Signature cut", stylist: "Unassigned", time: "12:30 pm", price: 8150, status: "Pending" },
      { id: "b09", customer: "Leah M.", service: "Long cut and blow dry", stylist: "Jonah Kim", time: "1:00 pm", price: 10650, status: "Confirmed" },
      { id: "b10", customer: "Sofia R.", service: "Gloss refresh", stylist: "Unassigned", time: "2:00 pm", price: 6900, status: "Confirmed" },
      { id: "b11", customer: "Tom H.", service: "Signature cut", stylist: "Marcus Reid", time: "2:30 pm", price: 8150, status: "Completed" },
      { id: "b12", customer: "Priya K.", service: "Long cut and blow dry", stylist: "Ava Laurent", time: "3:00 pm", price: 10650, status: "Confirmed" },
      { id: "b13", customer: "Mina L.", service: "Gloss refresh", stylist: "Priya Shah", time: "3:30 pm", price: 6900, status: "Pending" },
      { id: "b14", customer: "Tom H.", service: "Grey blending", stylist: "Jonah Kim", time: "4:00 pm", price: 9400, status: "Completed" },
      { id: "b15", customer: "Priya K.", service: "Grey blending", stylist: "Ava Laurent", time: "4:30 pm", price: 9400, status: "Cancelled" },
      { id: "b16", customer: "Leah M.", service: "Kids cut", stylist: "Ava Laurent", time: "5:00 pm", price: 4400, status: "Pending" },
      { id: "b17", customer: "Walk-in guest", service: "Skin fade and beard", stylist: "Marcus Reid", time: "5:30 pm", price: 6900, status: "No-show" },
      { id: "b18", customer: "Daniel Okafor", service: "Signature cut", stylist: "Marcus Reid", time: "6:00 pm", price: 8150, status: "Confirmed" },
    ],
    weekSchedule: [
      { day: "Mon", time: "", name: "Closed" },
      { day: "Tue", time: "9:00", name: "Daniel" },
      { day: "Wed", time: "10:00", name: "Sofia" },
      { day: "Thu", time: "11:30", name: "Kwame" },
      { day: "Fri", time: "1:00", name: "Leah" },
      { day: "Fri", time: "4:30", name: "Priya K." },
      { day: "Sat", time: "2:30", name: "Tom" },
      { day: "Sun", time: "3:30", name: "Mina" },
    ],
    services: [
      ...cuts.map((s, i) => ({ id: `s0${i + 1}`, name: s.name, price: s.price, durationMinutes: durationToMinutes(s.duration), category: "Cuts" as const })),
      ...colour.map((s, i) => ({ id: `s0${i + 5}`, name: s.name, price: s.price, durationMinutes: durationToMinutes(s.duration), category: "Colour" as const })),
      ...grooming.map((s, i) => ({ id: `s1${i}`, name: s.name, price: s.price, durationMinutes: durationToMinutes(s.duration), category: "Grooming" as const })),
      ...care.map((s, i) => ({ id: `s2${i}`, name: s.name, price: s.price, durationMinutes: durationToMinutes(s.duration), category: "Care" as const })),
    ],
    mostBooked: { name: publicMostBooked.name, minutes: durationToMinutes(publicMostBooked.duration), price: publicMostBooked.priceFrom, enabled: true },
    stylists: publicStylists.map((s, i) => ({
      id: `st${i + 1}`,
      name: s.name,
      role: s.role,
      specialty: s.specialty,
      experience: s.experience,
      rating: business.rating,
      todayBookings: s.bookingsToday,
      photo: photo(s.photo),
    })),
    customers: [
      { id: "c1", name: "Daniel Okafor", lastService: "Skin fade", visits: 2, spend: danielSpend.total, status: "Regular", photo: "/photos/a05-daniel.jpg" },
      { id: "c2", name: "Sofia R.", lastService: "Balayage", visits: 1, spend: null, status: "Regular", photo: null },
      { id: "c3", name: "Priya K.", lastService: "Grey blending", visits: 1, spend: null, status: "New", photo: null },
      { id: "c4", name: "Kwame A.", lastService: "Kids cut", visits: 1, spend: null, status: "Regular", photo: null },
      { id: "c5", name: "Leah M.", lastService: "Long cut and blow dry", visits: 1, spend: null, status: "Regular", photo: null },
      { id: "c6", name: "Tom H.", lastService: "Signature cut", visits: 1, spend: null, status: "Regular", photo: null },
      { id: "c7", name: "Mina L.", lastService: "Gloss refresh", visits: 1, spend: null, status: "New", photo: null },
    ],
    transformations: transformationCases.map((c, i) => ({
      id: `t${i + 1}`,
      title: c.title,
      tab: c.tab,
      detail: c.detail,
      service: c.service,
      // The stylist credit is the original's display string ("Ana, colour
      // director") — stored as-is, not mapped to a team member.
      stylist: c.stylist,
      minutes: durationToMinutes(c.time.replace(" in the chair", "")),
      priceLabel: c.price,
      before: photo(c.before),
      after: photo(c.after),
      active: true,
    })),
    lookbook: [
      { id: "l01", title: "Textured crop with a soft fade", category: "Fades", photo: photo("lb-01.webp") },
      { id: "l02", title: "Long balayage waves", category: "Colour", photo: photo("lb-02.webp") },
      { id: "l03", title: "Skin fade with a sharp line up", category: "Fades", photo: photo("lb-03.webp") },
      { id: "l04", title: "Glossy chestnut bob", category: "Colour", photo: photo("lb-04.webp") },
      { id: "l05", title: "Sculpted beard and taper", category: "Beard", photo: photo("lb-05.webp") },
      { id: "l06", title: "Natural curls shaped with a dry cut", category: "Curls", photo: photo("lb-06.webp") },
      { id: "l07", title: "Short textured pixie cut", category: "Curls", photo: photo("lb-07.webp") },
      { id: "l08", title: "Classic side part with natural grey", category: "Fades", photo: photo("lb-08.webp") },
      { id: "l09", title: "Sleek silk press on long hair", category: "Colour", photo: photo("lb-09.webp") },
      { id: "l10", title: "Kids cut with a neat side part", category: "Fades", photo: photo("lb-10.webp") },
      { id: "l11", title: "Copper colour melt in shoulder length hair", category: "Colour", photo: photo("lb-11.webp") },
      { id: "l12", title: "Slick back with a high fade", category: "Fades", photo: photo("lb-12.webp") },
      { id: "l13", title: "Layered shag with curtain bangs", category: "Curls", photo: photo("lb-13.webp") },
      { id: "l14", title: "Loose romantic braids for an event", category: "Curls", photo: photo("lb-14.webp") },
    ],
    reviews: publicReviews.map((r, i) => ({
      id: `r${i + 1}`,
      name: r.name,
      quote: r.quote,
      short: r.short,
      service: r.service,
      photo: r.photo ? photo(r.photo) : null,
      stars: 5,
      featured: r.featured ?? false,
      visible: true,
    })),
    content: {
      heroHeadline: business.tagline,
      heroSubhead: business.heroSubhead,
      heroPhoto: "/photos/a09-hero.jpg",
      aboutText: "Twelve stylists, one open floor. Every visit starts with a real consultation at the mirror, so you know the plan and the price before we begin.",
      whyCards: whyScissor.map((w) => ({ title: w.title, line: w.line, pills: w.pills, photo: w.photo })),
      visitCards: visitSteps.map((v) => ({ title: v.title, line: v.line, duration: v.duration, photo: v.photo })),
      faqs: publicFaqs.map((f) => ({ question: f.question, answer: f.answer })),
      address: business.address,
      phone: business.phone,
      email: business.email,
      hours: business.hoursShort,
    },
    offers: {
      title: "First visit 10% off",
      code: "WELCOME10",
      ends: "31 Dec 2026",
      active: true,
      closedDays: [
        { date: "25 Dec 2026", label: "Christmas Day" },
        { date: "1 Jan 2027", label: "New Year's Day" },
      ],
      slotMinutes: 30,
      bufferMinutes: 10,
      cancellationPolicy: "Free cancellation up to 12 hours before",
    },
    seo: {
      pageTitle: "Scissor | Hair Salon in Brooklyn, Cuts and Colour",
      metaDescription: "Scissor is a hair studio in Williamsburg, Brooklyn. Cuts, skin fades, colour and grooming for every head of hair. Book your chair today.",
      ogImage: "/photos/a11-og.jpg",
      showFramerBadge: true,
    },
    roles: [
      { name: "Super Admin", access: "Full access", people: 1 },
      { name: "Manager", access: "Bookings + services + content", people: 1 },
      { name: "Receptionist", access: "Bookings + customers", people: 1 },
      { name: "Stylist", access: "Own bookings only", people: 4 },
    ],
    // Placeholder names, exactly as designed on ADM-12 — do not "fix" them.
    admins: [
      { id: "a1", name: "A. Rahman", role: "Super Admin", status: "Active" },
      { id: "a2", name: "S. Malik", role: "Manager", status: "Active" },
      { id: "a3", name: "J. Khan", role: "Receptionist", status: "Active" },
    ],
    media: [
      { id: "m01", file: "hero-01.jpg", sizeKb: 84, category: "Hero", photo: "/photos/a13-01.jpg" },
      { id: "m02", file: "hero-02.jpg", sizeKb: 92, category: "Hero", photo: "/photos/a13-02.jpg" },
      { id: "m03", file: "look-01.jpg", sizeKb: 76, category: "Lookbook", photo: "/photos/a13-03.jpg" },
      { id: "m04", file: "look-02.jpg", sizeKb: 88, category: "Lookbook", photo: "/photos/a13-04.jpg" },
      { id: "m05", file: "look-03.jpg", sizeKb: 71, category: "Lookbook", photo: "/photos/a13-05.jpg" },
      { id: "m06", file: "look-04.jpg", sizeKb: 95, category: "Lookbook", photo: "/photos/a13-06.jpg" },
      { id: "m07", file: "stylist-marcus.jpg", sizeKb: 68, category: "Stylists", photo: "/photos/a13-07.jpg" },
      { id: "m08", file: "stylist-priya.jpg", sizeKb: 73, category: "Stylists", photo: "/photos/a13-08.jpg" },
      { id: "m09", file: "stylist-ava.jpg", sizeKb: 69, category: "Stylists", photo: "/photos/a13-09.jpg" },
      { id: "m10", file: "stylist-jonah.jpg", sizeKb: 77, category: "Stylists", photo: "/photos/a13-10.jpg" },
      { id: "m11", file: "before-after-01.jpg", sizeKb: 90, category: "Lookbook", photo: "/photos/a13-11.jpg" },
      { id: "m12", file: "og-image.jpg", sizeKb: 81, category: "Hero", photo: "/photos/a13-12.jpg" },
    ],
    notifications: {
      templates: [
        { id: "n1", name: "Booking confirmation", description: "Sent when a booking is confirmed — SMS + Email", sms: true, email: true },
        { id: "n2", name: "Reminder 24h before", description: "Sent 24 hours before the appointment — SMS + Email", sms: true, email: true },
        { id: "n3", name: "Review request after visit", description: "Sent after the visit ends — Email", sms: false, email: true },
        { id: "n4", name: "No-show follow-up", description: "Sent when a booking is marked No-show — SMS", sms: true, email: false },
      ],
      log: [
        { time: "28 Nov · 9:00 am", text: "Booking confirmation sent to Daniel Okafor", status: "Delivered" },
        { time: "28 Nov · 8:30 am", text: "Reminder sent to Sofia R.", status: "Delivered" },
        { time: "27 Nov · 6:00 pm", text: "Review request sent to Tom H.", status: "Delivered" },
      ],
    },
    settings: {
      businessName: "Scissor Hair Studio",
      address: "214 Wythe Ave, Brooklyn, NY 11249",
      phone: "(718) 555 0147",
      email: "hi@scissorhair.com",
      maintenance: false,
      lastBackup: "28 Nov 2026 01:00",
      activityLog: [
        { time: "01:00", text: "Backup completed" },
        { time: "09:12", text: "Daniel Okafor booking confirmed" },
        { time: "10:05", text: "Price updated — Balayage ৳27,550" },
        { time: "11:40", text: "New review from Sofia R." },
        { time: "13:20", text: "Offer WELCOME10 created" },
      ],
      health: { api: "OK", bookingForm: "OK", imagesBroken: 0 },
    },
  };
}
