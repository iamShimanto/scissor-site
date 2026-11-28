// Canonical public-site data for Scissor Hair Studio.
// Every figure is copied from ~/workspace/scissor-penpot/FULL-PLAN.md —
// never re-typed from memory. If a number changes, change it here and the
// whole public site (and the arithmetic test) follows.
//
// PRICES ARE IN BDT (Sir's decision, 28 Nov 2026): the original USD menu
// converted at $1 = ৳125.30, rounded to the nearest ৳50 (see lib/money.ts).
// Durations are the ORIGINAL's, not the board's — Skin fade is 40 min and
// Signature cut 45 min.

export const business = {
  name: "Scissor",
  fullName: "Scissor Hair Studio",
  tagline: "The art of great hair.",
  heroSubhead:
    "Cuts, colour and grooming for every head of hair. Tailored to your texture, your lifestyle and the look you actually want.",
  address: "214 Wythe Ave, Brooklyn, NY 11249",
  shortAddress: "214 Wythe Ave, Brooklyn",
  hours: "Tue–Sun, 9 am to 8 pm",
  hoursShort: "Tue–Sun, 9 am to 8 pm · Closed Mondays",
  closedDay: "Closed Mondays",
  phone: "(718) 555 0147",
  phoneNote: "555 number is a placeholder — replace with real number.",
  email: "hi@scissorhair.com",
  rating: 4.9,
  reviewCount: "980+",
  stylistsOnFloor: 12,
  hoursPerWeek: 66,
} as const;

export type Service = {
  name: string;
  price: number;
  duration: string;
};

export const cuts: Service[] = [
  { name: "Skin fade", price: 5650, duration: "40 min" },
  { name: "Signature cut", price: 8150, duration: "45 min" },
  { name: "Long layers", price: 10650, duration: "75 min" },
  { name: "Kids cut", price: 4400, duration: "30 min" },
];

export const colour: Service[] = [
  { name: "Full colour", price: 17550, duration: "2 hrs" },
  { name: "Balayage", price: 27550, duration: "3 hrs" },
  { name: "Grey blending", price: 9400, duration: "1 hr" },
  { name: "Gloss refresh", price: 6900, duration: "40 min" },
];

export const cutsSubtotal = cuts.reduce((sum, s) => sum + s.price, 0); // 28850
export const colourSubtotal = colour.reduce((sum, s) => sum + s.price, 0); // 61400
export const allServicesSubtotal = cutsSubtotal + colourSubtotal; // 90250

// Combo price — NOT the ৳5,650 skin-fade-alone price. Keep both.
export const mostBooked = {
  name: "Skin fade and beard",
  duration: "45 min",
  priceFrom: 6900,
  line: "Skin fade and beard, 45 min, from ৳6,900",
};

export const serviceMarquee = [
  "Skin fades",
  "Balayage",
  "Beard sculpts",
  "Silk press",
  "Colour correction",
  "Hot towel shaves",
  "Kids cuts",
];

export type Stylist = {
  name: string;
  role: string;
  specialty: string;
  bookingsToday: number;
  photo: string; // stem in lib/photos.ts
};

export const stylists: Stylist[] = [
  { name: "Priya Shah", role: "Senior stylist", specialty: "Long layers and blow dries", bookingsToday: 4, photo: "p07-priya" },
  { name: "Jonah Kim", role: "Barber and stylist", specialty: "Textured crops and curls", bookingsToday: 3, photo: "p07-jonah" },
  { name: "Ava Laurent", role: "Colour director", specialty: "Balayage and lived in colour", bookingsToday: 4, photo: "p07-ava" },
  { name: "Marcus Reid", role: "Senior barber", specialty: "Skin fades and beard sculpts", bookingsToday: 5, photo: "p07-marcus" },
];

export type Review = {
  name: string;
  initial: string;
  short: string;
  quote: string;
  service: string;
  featured?: boolean;
  photo?: string; // stem in lib/photos.ts
};

export const reviews: Review[] = [
  {
    name: "Daniel Okafor",
    initial: "D",
    short: "Best fade in Brooklyn",
    quote:
      "I have been to a lot of barbers. Marcus is the first one who asked how I actually wear my hair before picking up the clippers.",
    service: "Skin fade with Marcus",
    featured: true,
    photo: "p09-daniel",
  },
  {
    name: "Sofia R.",
    initial: "S",
    short: "My colour has never looked this soft",
    quote: "My colour has never looked this soft.",
    service: "Balayage with Priya",
  },
  {
    name: "Priya K.",
    initial: "P",
    short: "They actually listen",
    quote: "They actually listen.",
    service: "Long layers with Ava",
  },
  {
    name: "Kwame A.",
    initial: "K",
    short: "Kids cut without the tears",
    quote: "Kids cut without the tears.",
    service: "Kids cut with Jonah",
  },
  {
    name: "Leah M.",
    initial: "L",
    short: "Curls finally done right",
    quote: "Curls finally done right.",
    service: "Curl cut with Ava",
  },
  {
    name: "Tom H.",
    initial: "T",
    short: "Worth every minute",
    quote: "Worth every minute.",
    service: "Signature cut with Marcus",
  },
  {
    name: "Mina L.",
    initial: "M",
    short: "Calm, kind and so skilled",
    quote: "Calm, kind and so skilled.",
    service: "Gloss refresh with Priya",
  },
];

export const featuredReview = reviews[0];

export type Faq = { id: string; question: string; answer: string };

export const faqs: Faq[] = [
  {
    id: "q1",
    question: "Do you charge by gender?",
    answer:
      "No. We price by service, length and time — never by gender. The price on the menu is the price you pay.",
  },
  {
    id: "q2",
    question: "How do I book an appointment?",
    answer:
      "Call the studio or book online — send a request and we will confirm your time within the hour.",
  },
  {
    id: "q3",
    question: "Do you take walk-ins?",
    answer:
      "Yes — walk-ins are welcome Tue–Sun whenever a chair is free. Booking ahead is the only way to guarantee your stylist and time.",
  },
  {
    id: "q4",
    question: "How long does a colour appointment take?",
    answer:
      "A full colour takes about 2 hours and a balayage about 3 hours. Grey blending is around an hour and a gloss refresh about 40 minutes — your stylist confirms the time at the consultation.",
  },
  {
    id: "q5",
    question: "Which products do you use?",
    answer:
      "Professional colour and care products, chosen for your hair type. Ask your stylist at the mirror and they will walk you through what is going on your hair and why.",
  },
  {
    id: "q6",
    question: "What is your cancellation policy?",
    answer:
      "Free cancellation up to 12 hours before your appointment. Inside 12 hours, call the studio and we will do our best to move you.",
  },
];

export const whyScissor = [
  {
    n: "01",
    title: "Real consultation first",
    line: "Every visit starts at the mirror — texture, lifestyle, the look you want.",
  },
  {
    n: "02",
    title: "One standard, every head",
    line: "Fades, curls, colour and beards — one standard across the whole floor.",
  },
  {
    n: "03",
    title: "Transparent pricing",
    line: "The price on the menu is the price you pay. No surprises at the till.",
  },
  {
    n: "04",
    title: "Twelve stylists, one floor",
    line: "Twelve stylists on one open floor — the right hands for your hair.",
  },
];

export const visitSteps = [
  {
    n: "01",
    title: "Consultation at the mirror",
    line: "We talk texture, lifestyle and the look you want before a clipper is lifted.",
  },
  {
    n: "02",
    title: "The cut / colour",
    line: "Your stylist works to the plan agreed at the mirror — fades, colour or both.",
  },
  {
    n: "03",
    title: "Wash and finish",
    line: "Hot towel, wash and a finish that holds until your next visit.",
  },
  {
    n: "04",
    title: "The final mirror check",
    line: "You check every angle with your stylist before you leave the chair.",
  },
];

export type TransformationCase = {
  id: string;
  tab: string;
  title: string;
  detail: string;
  service: string;
  time: string;
  stylist: string;
  price: string;
  before: string; // stem in lib/photos.ts
  after: string;
};

export const transformationCases: TransformationCase[] = [
  {
    id: "brunette",
    tab: "Brunette to soft blonde",
    title: "Brunette to soft blonde",
    detail: "Dark brown lifted to a soft, lived-in blonde — no harsh lines, no brass.",
    service: "Balayage",
    time: "3 hrs in the chair",
    stylist: "Priya",
    price: "from ৳27,550",
    before: "a06-case2-before",
    after: "a06-case2-after",
  },
  {
    id: "overgrown",
    tab: "From overgrown to sharp",
    title: "From overgrown to sharp",
    detail: "Low skin fade blended into textured length on top, beard shaped to match the jawline.",
    service: "Skin fade and beard sculpt",
    time: "70 min in the chair",
    stylist: "Marcus",
    price: "from ৳6,900",
    before: "p06-before",
    after: "p06-after",
  },
  {
    id: "grey",
    tab: "Grey blending, natural finish",
    title: "Grey blending, natural finish",
    detail: "Grey softened into the natural colour — a finish that grows out without a line.",
    service: "Grey blending",
    time: "1 hr in the chair",
    stylist: "Priya",
    price: "from ৳9,400",
    before: "p01-before",
    after: "a07-01",
  },
];

// Board state, kept as designed (PUB-06): the active tab reads
// "Brunette to soft blonde" while the case detail shows
// "From overgrown to sharp". Clicking a tab syncs both.
export const defaultTransformationTab = 0; // "Brunette to soft blonde"
export const defaultTransformationCase = 1; // "From overgrown to sharp"

export type Look = { stem: string; label: string };

export const lookbook: Look[] = [
  { stem: "p10-look-01", label: "Balayage, back view" },
  { stem: "p10-look-02", label: "Taper fade, side profile" },
  { stem: "p10-look-03", label: "Long wavy blowout" },
  { stem: "p10-look-04", label: "Beard trim, close-up" },
  { stem: "p10-look-05", label: "Short pixie cut" },
  { stem: "p10-look-06", label: "Curly afro cut" },
  { stem: "p01-look-01", label: "Blonde balayage" },
  { stem: "p01-look-02", label: "Silk press" },
  { stem: "p01-look-03", label: "Beard sculpt" },
  { stem: "p01-look-04", label: "Kids cut" },
  { stem: "p01-look-05", label: "Finger waves" },
  { stem: "p01-look-06", label: "Long layers" },
  { stem: "a07-01", label: "Grey blending" },
  { stem: "a07-02", label: "Gloss shine" },
];

export const aboutServices = [
  {
    name: "Curls",
    line: "Curl-by-curl cuts and silk press — shaped dry, finished soft.",
    photo: "p03-curls",
  },
  { name: "Fades", line: "Skin fades and sharp lines, blended clean.", photo: "p07-jonah" },
  {
    name: "Colour",
    line: "Balayage, gloss and grey blending — soft, never brassy.",
    photo: "p10-look-01",
  },
  {
    name: "Beard",
    line: "Beard sculpts and hot towel shaves, shaped to your jawline.",
    photo: "p10-look-04",
  },
  {
    name: "Kids",
    line: "Patient cuts for little heads — no tears, no rush.",
    photo: "p01-look-04",
  },
];

// Admin sample figures (Sat 28 Nov 2026) — used by the arithmetic test
// so the public site and the admin boards can never drift apart.
export const todayBookings = {
  confirmed: 7,
  completed: 5,
  pending: 4,
  cancelled: 1,
  noShow: 1,
  total: 18,
};

export const weekRevenue = [147850, 165400, 155350, 182950, 161650, 160900, 85950];
export const weekRevenueTotal = weekRevenue.reduce((sum, d) => sum + d, 0); // 1060050
export const todayRevenue = 160900;
export const pendingRequests = 4;

export const stylistToday = { Marcus: 5, Priya: 4, Ava: 4, Jonah: 3 };
export const stylistTodayTotal = Object.values(stylistToday).reduce((sum, n) => sum + n, 0); // 16

export const danielSpend = { skinFade: 5650, beardCombo: 6900, total: 12550 };

export const boardCount = { designSystem: 1, public: 12, admin: 15, mobile: 3, total: 31 };
