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
  category: "Cuts" | "Colour" | "Beard" | "Kids";
}

export interface Stylist {
  id: string;
  name: string;
  role: string;
  specialty: string;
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
  quote: string;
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
    mostBookedLine: string;
    heroPhoto: string;
    aboutText: string;
    whyReasons: string[];
    visitSteps: string[];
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

// @ts-expect-error TS5097 — the .ts extension is required for Node's
// type-stripping test runner; Next resolves the same path fine.
import { taka } from "./money.ts";

export function formatDuration(minutes: number): string {
  if (minutes < 60) return `${minutes} min`;
  if (minutes === 60) return "1 hr";
  if (minutes % 60 === 0) return `${minutes / 60} hrs`;
  return `${minutes} min`;
}

export function money(amount: number): string {
  return taka(amount);
}

export function seedAdminData(): AdminData {
  return {
    stats: {
      todayBookings: 18,
      todayRevenue: 160900,
      pendingRequests: 4,
      rating: 4.9,
      reviewCount: "980+",
    },
    // Mon–Sun, kept in this order on purpose: 147850+165400+155350+182950+161650+160900+85950 = 1060050.
    weekRevenue: [
      { day: "Mon", amount: 147850 },
      { day: "Tue", amount: 165400 },
      { day: "Wed", amount: 155350 },
      { day: "Thu", amount: 182950 },
      { day: "Fri", amount: 161650 },
      { day: "Sat", amount: 160900 },
      { day: "Sun", amount: 85950 },
    ],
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
      { id: "b09", customer: "Leah M.", service: "Long layers", stylist: "Jonah Kim", time: "1:00 pm", price: 10650, status: "Confirmed" },
      { id: "b10", customer: "Sofia R.", service: "Gloss refresh", stylist: "Unassigned", time: "2:00 pm", price: 6900, status: "Confirmed" },
      { id: "b11", customer: "Tom H.", service: "Signature cut", stylist: "Marcus Reid", time: "2:30 pm", price: 8150, status: "Completed" },
      { id: "b12", customer: "Priya K.", service: "Long layers", stylist: "Ava Laurent", time: "3:00 pm", price: 10650, status: "Confirmed" },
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
      { id: "s01", name: "Skin fade", price: 5650, durationMinutes: 40, category: "Cuts" },
      { id: "s02", name: "Signature cut", price: 8150, durationMinutes: 45, category: "Cuts" },
      { id: "s03", name: "Long layers", price: 10650, durationMinutes: 75, category: "Cuts" },
      { id: "s04", name: "Kids cut", price: 4400, durationMinutes: 30, category: "Cuts" },
      { id: "s05", name: "Full colour", price: 17550, durationMinutes: 120, category: "Colour" },
      { id: "s06", name: "Balayage", price: 27550, durationMinutes: 180, category: "Colour" },
      { id: "s07", name: "Grey blending", price: 9400, durationMinutes: 60, category: "Colour" },
      { id: "s08", name: "Gloss refresh", price: 6900, durationMinutes: 40, category: "Colour" },
    ],
    mostBooked: { name: "Skin fade and beard", minutes: 45, price: 6900, enabled: true },
    stylists: [
      { id: "st1", name: "Marcus Reid", role: "Senior barber", specialty: "Skin fades and beard sculpts", rating: 4.9, todayBookings: 5, photo: "/photos/a04-marcus.jpg" },
      { id: "st2", name: "Priya Shah", role: "Senior stylist", specialty: "Long layers and blow dries", rating: 4.9, todayBookings: 4, photo: "/photos/a04-priya.jpg" },
      { id: "st3", name: "Ava Laurent", role: "Colour director", specialty: "Balayage and lived in colour", rating: 4.9, todayBookings: 4, photo: "/photos/a04-ava.jpg" },
      { id: "st4", name: "Jonah Kim", role: "Barber and stylist", specialty: "Textured crops and curls", rating: 4.9, todayBookings: 3, photo: "/photos/a04-jonah.jpg" },
    ],
    customers: [
      { id: "c1", name: "Daniel Okafor", lastService: "Skin fade", visits: 2, spend: 12550, status: "Regular", photo: "/photos/a05-daniel.jpg" },
      { id: "c2", name: "Sofia R.", lastService: "Balayage", visits: 1, spend: null, status: "Regular", photo: null },
      { id: "c3", name: "Priya K.", lastService: "Grey blending", visits: 1, spend: null, status: "New", photo: null },
      { id: "c4", name: "Kwame A.", lastService: "Kids cut", visits: 1, spend: null, status: "Regular", photo: null },
      { id: "c5", name: "Leah M.", lastService: "Long layers", visits: 1, spend: null, status: "Regular", photo: null },
      { id: "c6", name: "Tom H.", lastService: "Signature cut", visits: 1, spend: null, status: "Regular", photo: null },
      { id: "c7", name: "Mina L.", lastService: "Gloss refresh", visits: 1, spend: null, status: "New", photo: null },
    ],
    transformations: [
      { id: "t1", title: "From overgrown to sharp", service: "Skin fade and beard sculpt", stylist: "Marcus Reid", minutes: 70, priceLabel: "from ৳6,900", before: "/photos/a06-case1-before.jpg", after: "/photos/a06-case1-after.jpg", active: true },
      { id: "t2", title: "Brunette to soft blonde", service: "Balayage", stylist: "Priya Shah", minutes: 180, priceLabel: "৳27,550", before: "/photos/a06-case2-before.jpg", after: "/photos/a06-case2-after.jpg", active: true },
      { id: "t3", title: "Curls, defined", service: "Long layers", stylist: "Ava Laurent", minutes: 75, priceLabel: "৳10,650", before: "/photos/a06-case3-before.jpg", after: "/photos/a06-case3-after.jpg", active: true },
      { id: "t4", title: "Beard sculpt, sharp", service: "Beard sculpt", stylist: "Marcus Reid", minutes: 45, priceLabel: "from ৳6,900", before: "/photos/a06-case4-before.jpg", after: "/photos/a06-case4-after.jpg", active: true },
    ],
    lookbook: [
      { id: "l01", title: "Grey blending", category: "Fades", photo: "/photos/a07-01.jpg" },
      { id: "l02", title: "Gloss shine", category: "Colour", photo: "/photos/a07-02.jpg" },
      { id: "l03", title: "Textured top", category: "Fades", photo: "/photos/a07-03.jpg" },
      { id: "l04", title: "Low fade", category: "Fades", photo: "/photos/a07-04.jpg" },
      { id: "l05", title: "Curly top", category: "Curls", photo: "/photos/a07-05.jpg" },
      { id: "l06", title: "Blonde bob", category: "Colour", photo: "/photos/a07-06.jpg" },
      { id: "l07", title: "Hot towel shave", category: "Beard", photo: "/photos/a07-07.jpg" },
      { id: "l08", title: "Braids / updo", category: "Curls", photo: "/photos/a07-08.jpg" },
      { id: "l09", title: "Red colour", category: "Colour", photo: "/photos/a07-09.jpg" },
      { id: "l10", title: "Buzz cut", category: "Fades", photo: "/photos/a07-10.jpg" },
      { id: "l11", title: "Curtain bangs", category: "Colour", photo: "/photos/a07-11.jpg" },
      { id: "l12", title: "Pompadour", category: "Fades", photo: "/photos/a07-12.jpg" },
      { id: "l13", title: "Blonde highlights", category: "Colour", photo: "/photos/a07-13.jpg" },
      { id: "l14", title: "Boy's cut", category: "Fades", photo: "/photos/a07-14.jpg" },
    ],
    reviews: [
      { id: "r1", name: "Daniel Okafor", quote: "Best fade in Brooklyn", stars: 5, featured: true, visible: true },
      { id: "r2", name: "Sofia R.", quote: "My colour has never looked this soft", stars: 5, featured: false, visible: true },
      { id: "r3", name: "Priya K.", quote: "They actually listen", stars: 5, featured: false, visible: true },
      { id: "r4", name: "Kwame A.", quote: "Kids cut without the tears", stars: 5, featured: false, visible: true },
      { id: "r5", name: "Leah M.", quote: "Curls finally done right", stars: 5, featured: false, visible: true },
      { id: "r6", name: "Tom H.", quote: "Worth every minute", stars: 5, featured: false, visible: true },
      { id: "r7", name: "Mina L.", quote: "Calm, kind and so skilled", stars: 5, featured: false, visible: true },
    ],
    content: {
      heroHeadline: "The art of great hair.",
      heroSubhead: "Cuts, colour and grooming for every head of hair. Tailored to your texture, your lifestyle and the look you actually want.",
      mostBookedLine: "Skin fade and beard, 45 min, from ৳6,900",
      heroPhoto: "/photos/a09-hero.jpg",
      aboutText: "Twelve stylists, one open floor. Every visit starts with a real consultation at the mirror — we ask how you actually wear your hair before we pick up the clippers.",
      whyReasons: [
        "Real consultation first",
        "One standard, every head",
        "Transparent pricing",
        "Twelve stylists, one floor",
      ],
      visitSteps: [
        "Consultation at the mirror",
        "The cut / colour",
        "Wash & finish",
        "The final mirror check",
      ],
      faqs: [
        { question: "Do you charge by gender?", answer: "No. We price by service, length and time — never by gender. The price on the menu is the price you pay." },
        { question: "How do I book an appointment?", answer: "Call the studio or book online — send a request and we will confirm your time within the hour." },
        { question: "Do you take walk-ins?", answer: "Yes — walk-ins are welcome Tue–Sun whenever a chair is free. Booking ahead is the only way to guarantee your stylist and time." },
        { question: "How long does a colour appointment take?", answer: "A full colour takes about 2 hours and a balayage about 3 hours. Grey blending is around an hour and a gloss refresh about 40 minutes — your stylist confirms the time at the consultation." },
        { question: "Which products do you use?", answer: "Professional colour and care products, chosen for your hair type. Ask your stylist at the mirror and they will walk you through what is going on your hair and why." },
        { question: "What is the cancellation policy?", answer: "Free cancellation up to 12 hours before your appointment. Inside 12 hours, call the studio and we will do our best to move you." },
      ],
      address: "214 Wythe Ave, Brooklyn, NY 11249",
      phone: "(718) 555 0147",
      email: "hi@scissorhair.com",
      hours: "Tue–Sun, 9 am to 8 pm · Closed Mondays",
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
      metaDescription: "Cuts, colour and grooming for every head of hair. Tailored to your texture, your lifestyle and the look you actually want.",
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
