// Canonical public-site data for Scissor Hair Studio.
//
// Copy, prices, durations and photo choices are the ORIGINAL's
// (https://scissor.framer.website), read 28 Nov 2026 — see
// research-original.md. Never re-type them from memory; if a value
// changes, change it here and the whole public site (and the
// arithmetic test) follows.
//
// PRICES ARE IN BDT (Sir's decision, 28 Nov 2026): the original USD menu
// converted at $1 = ৳125.30, rounded to the nearest ৳50 (see lib/money.ts).
// Service names are the ORIGINAL's — "Long cut and blow dry", not the
// "Long layers" shorthand Sir's price table used (same $85 / 75 min).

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
  walkIns: "Every morning until noon",
  phone: "(718) 555 0147",
  email: "hi@scissorhair.com",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=214+Wythe+Ave+Brooklyn+NY+11249",
  instagramUrl: "https://www.instagram.com/",
  rating: 4.9,
  reviewCount: "980+",
  stylistsOnFloor: 12,
  hoursPerWeek: 66,
} as const;

export type Service = {
  name: string;
  price: number;
  duration: string;
  // The original's own line under each service. Filled from the original's
  // menu; empty until the research pass supplies it.
  description?: string;
};

export const cuts: Service[] = [
  { name: "Skin fade", price: 5650, duration: "40 min", description: "Clipper fade blended by hand, with a sharp line up." },
  { name: "Signature cut", price: 8150, duration: "45 min", description: "Consultation, wash, precision cut and finish." },
  { name: "Long cut and blow dry", price: 10650, duration: "75 min", description: "For hair past the shoulders, shaped and finished with a round brush." },
  { name: "Kids cut", price: 4400, duration: "30 min", description: "Under twelve, any style, patience included." },
];

// Category presentation on the public menu — the original's own chips,
// intro and cover photo per category (research-original.md §1.03).
export const serviceCategoryMeta: Record<
  string,
  { chips: string[]; photo: string; intro: string }
> = {
  Cuts: {
    chips: ["Fades", "Crops", "Long layers"],
    photo: "cov-cuts.webp",
    intro: "Precision cuts for every length and texture, finished the way you actually wear it.",
  },
  Colour: {
    chips: ["Balayage", "Gloss", "Grey blending"],
    photo: "cov-colour.webp",
    intro: "Colour mixed for your skin tone and the light you live in, from a soft gloss to a full change.",
  },
  Grooming: {
    chips: ["Beard", "Shave", "Line up"],
    photo: "cov-grooming.webp",
    intro: "Beard work and shaves from barbers who take their time, with hot towels as standard.",
  },
  Care: {
    chips: ["Gloss", "Keratin", "Scalp"],
    photo: "cov-care.webp",
    intro: "Treatments that repair, smooth and protect your hair between appointments.",
  },
};

export const colour: Service[] = [
  { name: "Full colour", price: 17550, duration: "2 hrs", description: "One rich shade from root to tip, glossed for shine." },
  { name: "Balayage", price: 27550, duration: "3 hrs", description: "Hand painted lightness that grows out softly." },
  { name: "Grey blending", price: 9400, duration: "1 hr", description: "Natural coverage that keeps a little of your grey." },
  { name: "Gloss refresh", price: 6900, duration: "40 min", description: "A shine and tone top up between colour visits." },
];

export const grooming: Service[] = [
  { name: "Beard sculpt", price: 4400, duration: "30 min", description: "Trim, shape, hot towel and conditioning oil." },
  { name: "Hot towel shave", price: 6250, duration: "40 min", description: "A classic straight razor shave with two hot towels." },
  { name: "Line up and tidy", price: 3150, duration: "20 min", description: "Edges, neckline and a quick refresh between cuts." },
  { name: "Cut and beard", price: 8750, duration: "60 min", description: "A full haircut plus a beard sculpt in one visit." },
];

export const care: Service[] = [
  { name: "Gloss treatment", price: 5650, duration: "30 min", description: "A shine and tone refresh for any colour." },
  { name: "Keratin smoothing", price: 22550, duration: "2 hrs", description: "Frizz control that lasts up to three months." },
  { name: "Scalp ritual", price: 7500, duration: "40 min", description: "Exfoliation, massage and a nourishing mask." },
  { name: "Bond repair", price: 8150, duration: "45 min", description: "Strengthening treatment for colour treated hair." },
];

export const cutsSubtotal = cuts.reduce((sum, s) => sum + s.price, 0); // 28850
export const colourSubtotal = colour.reduce((sum, s) => sum + s.price, 0); // 61400
export const groomingSubtotal = grooming.reduce((sum, s) => sum + s.price, 0); // 22550
export const careSubtotal = care.reduce((sum, s) => sum + s.price, 0); // 43850
export const allServicesSubtotal =
  cutsSubtotal + colourSubtotal + groomingSubtotal + careSubtotal; // 156650

// Add-ons — /services only, not on the homepage (research §3.03).
// USD "+ $X" converted at the same $1 = ৳125.30, nearest ৳50.
export type AddOn = { name: string; description: string; price: number; duration: string };
export const addOns: AddOn[] = [
  { name: "Scalp massage", description: "Ten minutes of pressure point massage with warm oil.", price: 1900, duration: "10 min" },
  { name: "Gloss top up", description: "A quick shine and tone refresh with any cut.", price: 3150, duration: "15 min" },
  { name: "Beard oil finish", description: "Hot towel, conditioning oil and a soft brush out.", price: 1250, duration: "5 min" },
  { name: "Brow tidy", description: "A clean up and shape for any brow.", price: 1500, duration: "10 min" },
  { name: "Deep condition", description: "A moisture mask while you process or rest.", price: 2500, duration: "15 min" },
  { name: "Hair design", description: "Simple clipper lines or patterns, drawn freehand.", price: 1900, duration: "15 min" },
];

// Combo price — NOT the ৳5,650 skin-fade-alone price. Keep both.
// The original's line is "45 min, from $55" — the thumbnail is the
// Before/After tab-1 "after" photo (same file).
export const mostBooked = {
  name: "Skin fade and beard",
  duration: "45 min",
  priceFrom: 6900,
  line: "Skin fade and beard, 45 min, from ৳6,900",
  photo: "ba1-after.webp",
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
  slug: string;
  role: string;
  specialty: string;
  experience: string;
  tagline: string;
  bio: string;
  recentWork: { stem: string; alt: string }[];
  bookingsToday: number;
  photo: string; // stem in lib/photos.ts
};

export const stylists: Stylist[] = [
  {
    name: "Priya Shah",
    slug: "priya-shah",
    role: "Senior stylist",
    specialty: "Long layers and blow dries",
    experience: "9 years",
    tagline: "Shapes long hair for movement and teaches every client how to style it at home.",
    bio: "Priya trained in London and spent six years on editorial shoots before joining Scissor. She loves long hair with real movement and teaches every client a five minute way to style it at home.",
    recentWork: [
      { stem: "rw-priya-1.webp", alt: "Long dark brown hair cut in soft face framing layers with a smooth blow dry" },
      { stem: "rw-priya-2.webp", alt: "Shoulder length chestnut blowout with soft curtain bangs" },
      { stem: "rw-priya-3.webp", alt: "Chin length layered men's cut blow dried into a soft flow" },
    ],
    bookingsToday: 4,
    photo: "sty-priya.webp",
  },
  {
    name: "Jonah Kim",
    slug: "jonah-kim",
    role: "Barber and stylist",
    specialty: "Textured crops and curls",
    experience: "7 years",
    tagline: "Cuts curls dry and crops with scissors, so every texture keeps its natural movement.",
    bio: "Jonah cuts curls dry and crops with scissors, so every texture keeps its natural shape. He is the go to for anyone growing out a fade or finding their curl pattern again.",
    recentWork: [
      { stem: "rw-jonah-1.webp", alt: "Short textured crop with a soft low taper" },
      { stem: "rw-jonah-2.webp", alt: "Defined curls on top with a clean low taper" },
      { stem: "rw-jonah-3.webp", alt: "Short curly pixie cut with soft defined curls" },
    ],
    bookingsToday: 3,
    photo: "sty-jonah.webp",
  },
  {
    name: "Ava Laurent",
    slug: "ava-laurent",
    role: "Colour director",
    specialty: "Balayage and lived in colour",
    experience: "11 years",
    tagline: "Leads the colour bar and mixes every shade by eye, from soft gloss to full change.",
    bio: "Ava leads the colour bar. She mixes every shade by eye, from soft lived in balayage to full colour changes, and always tests on a strand first.",
    recentWork: [
      { stem: "rw-ava-1.webp", alt: "Long wavy hair with a honey and caramel balayage" },
      { stem: "rw-ava-2.webp", alt: "Shoulder length hair in a glossy lived in copper colour" },
      { stem: "rw-ava-3.webp", alt: "Swept back men's hair with soft ash brown highlights" },
    ],
    bookingsToday: 4,
    photo: "sty-ava.webp",
  },
  {
    name: "Marcus Reid",
    slug: "marcus-reid",
    role: "Senior barber",
    specialty: "Skin fades and beard sculpts",
    experience: "12 years",
    tagline: "Twelve years behind the chair, known for razor sharp fades and beards that grow out clean.",
    bio: "Marcus has been behind the chair for twelve years and is known for razor sharp fades and beards that grow out clean. Ask him about his hot towel ritual.",
    recentWork: [
      { stem: "rw-marcus-1.webp", alt: "Mid skin fade with a sculpted short beard" },
      { stem: "rw-marcus-2.webp", alt: "Sculpted high top with a smooth skin fade and crisp line up" },
      { stem: "rw-marcus-3.webp", alt: "Tousled pixie cut with a skin faded undercut" },
    ],
    bookingsToday: 5,
    photo: "sty-marcus.webp",
  },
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

// Reviews — the 4 featured reviewers rotate in this order (Sofia →
// Kwame → Leah → Daniel, 7 s each); the other three have pills only, no
// long quote or portrait. Quotes, services and portraits are the
// original's, verbatim (research §1.08).
export const reviews: Review[] = [
  {
    name: "Sofia Russo",
    initial: "S",
    short: "My colour has never looked this soft",
    quote: "Ava listened, mixed, tested and nailed it. My balayage still looks soft three months later.",
    service: "Balayage with Ava",
    featured: true,
    photo: "rev-sofia.webp",
  },
  {
    name: "Kwame Asante",
    initial: "K",
    short: "Kids cut without the tears",
    quote: "My son and I book back to back on Saturdays. Same chairs, same care, and we both walk out happy.",
    service: "Cut and kids cut",
    featured: true,
    photo: "rev-kwame.webp",
  },
  {
    name: "Leah Martin",
    initial: "L",
    short: "Curls finally done right",
    quote: "Finally a salon where curly hair is not treated like a problem. Jonah gets my curls right every single time.",
    service: "Curl cut with Jonah",
    featured: true,
    photo: "rev-leah.webp",
  },
  {
    name: "Daniel Okafor",
    initial: "D",
    short: "Best fade in Brooklyn",
    quote:
      "I have been to a lot of barbers. Marcus is the first one who asked how I actually wear my hair before picking up the clippers.",
    service: "Skin fade with Marcus",
    featured: true,
    photo: "rev-daniel.webp",
  },
  {
    name: "Priya K.",
    initial: "P",
    short: "They actually listen",
    quote: "They actually listen.",
    service: "Long layers with Ava",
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

// The review pills strip (STATIC on the original — not a marquee) in DOM
// order: short title + short name.
export const reviewPills = [
  { title: "Best fade in Brooklyn", name: "Daniel O." },
  { title: "My colour has never looked this soft", name: "Sofia R." },
  { title: "They actually listen", name: "Priya K." },
  { title: "Kids cut without the tears", name: "Kwame A." },
  { title: "Curls finally done right", name: "Leah M." },
  { title: "Worth every minute", name: "Tom H." },
  { title: "Calm, kind and so skilled", name: "Mina L." },
];

export type Faq = { id: string; question: string; answer: string };

export const faqs: Faq[] = [
  {
    id: "q1",
    question: "Do you charge differently for men and women?",
    answer:
      "No. Our prices are set by the service, the length of your hair and the time it takes, never by gender.",
  },
  {
    id: "q2",
    question: "How do I book an appointment?",
    answer:
      "Call the studio or book online. Pick your service and stylist and we confirm within the hour.",
  },
  {
    id: "q3",
    question: "Do you take walk ins?",
    answer:
      "Yes, every morning from 9 am until noon, depending on chair availability. Booking ahead is the best way to see your favourite stylist.",
  },
  {
    id: "q4",
    question: "How long does a colour appointment take?",
    answer:
      "Most colour services take between one and three hours. Your stylist gives you an exact time at your consultation.",
  },
  {
    id: "q5",
    question: "Which products do you use?",
    answer:
      "Professional, low tox colour and care brands that suit every hair type. We always tell you what we use and why.",
  },
  {
    id: "q6",
    question: "What is your cancellation policy?",
    answer:
      "Please give us 24 hours notice to cancel or move your appointment, so we can offer the chair to someone else.",
  },
];

export const whyScissor = [
  {
    n: "01",
    title: "Consultation first",
    line: "Every visit starts with ten unhurried minutes at the mirror. We agree on the look, the time and the price before we begin.",
    pills: ["Face shape", "Texture check", "Clear pricing"],
    photo: "why-consult.webp",
  },
  {
    n: "02",
    title: "Every hair type, every person",
    line: "Fades, coils, fine straight hair or thick curls. Our barbers and colourists train across every texture, so nobody is turned away.",
    pills: ["Barbers", "Colourists", "Curl specialists"],
    photo: "why-texture.webp",
  },
  {
    n: "03",
    title: "Products we trust",
    line: "Professional, low tox colour and care, matched to your hair and explained so you can keep it looking good at home.",
    pills: ["Low tox", "Salon grade", "Cruelty free"],
    photo: "why-products.webp",
  },
  {
    n: "04",
    title: "A calm, open studio",
    line: "Natural light, good music and no rush. One open floor where everyone books by the service, never by who they are.",
    pills: ["Open floor", "Walk ins", "Free coffee"],
    photo: "why-calm.webp",
  },
];

export const visitSteps = [
  {
    n: "01",
    title: "Book",
    line: "Pick a service and a stylist online or by phone. We confirm within the hour.",
    duration: "2 minutes",
    photo: "vis-book.webp",
  },
  {
    n: "02",
    title: "Consult",
    line: "Ten minutes at the mirror to agree on the look, the time and the price.",
    duration: "10 minutes",
    photo: "vis-consult.webp",
  },
  {
    n: "03",
    title: "Create",
    line: "Your stylist gets to work while you relax with a coffee and good music.",
    duration: "45 to 180 minutes",
    photo: "vis-create.webp",
  },
  {
    n: "04",
    title: "Care",
    line: "Leave with a styling tip, the right products and a rebook date that suits you.",
    duration: "5 minutes",
    photo: "vis-care.webp",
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
    id: "overgrown",
    tab: "Skin fade and beard",
    title: "From overgrown to sharp",
    detail: "A low skin fade blended into textured length on top, with the beard shaped to match the jawline.",
    service: "Skin fade and beard sculpt",
    time: "70 min",
    // The original credits "Marcus, senior barber" here; tabs 2–3 credit
    // Ana and Theo, who appear nowhere else on the site. Reproduced as-is.
    stylist: "Marcus, senior barber",
    price: "from ৳6,900",
    before: "ba1-before.webp",
    after: "ba1-after.webp",
  },
  {
    id: "brunette",
    tab: "Brunette to soft blonde",
    title: "Brunette to soft blonde",
    detail: "Hand painted balayage lifted in two sessions, then glossed to a warm honey tone that grows out without harsh lines.",
    service: "Balayage and gloss",
    time: "3 hrs 30 min",
    stylist: "Ana, colour director",
    price: "from ৳27,550",
    // Verified visually: dark brown straight hair is the before, honey
    // blonde waves the after (same woman, same chair).
    before: "ba2-b.webp",
    after: "ba2-a.webp",
  },
  {
    id: "curls",
    tab: "Curl reshape",
    title: "Curl reshape",
    detail: "A dry cut curl by curl to remove weight and bring back shape, finished with a hydrating treatment.",
    service: "Curl cut and treatment",
    time: "90 min",
    stylist: "Theo, curl specialist",
    price: "from ৳6,900",
    // Verified visually: flat straight hair is the before, defined curls
    // with shape the after (same woman, same chair).
    before: "ba3-a.webp",
    after: "ba3-b.webp",
  },
];

export type Look = { stem: string; label: string };

export const lookbook: Look[] = [
  { stem: "lb-01.webp", label: "Textured crop with a soft fade" },
  { stem: "lb-02.webp", label: "Long balayage waves" },
  { stem: "lb-03.webp", label: "Skin fade with a sharp line up" },
  { stem: "lb-04.webp", label: "Glossy chestnut bob" },
  { stem: "lb-05.webp", label: "Sculpted beard and taper" },
  { stem: "lb-06.webp", label: "Natural curls shaped with a dry cut" },
  { stem: "lb-07.webp", label: "Short textured pixie cut" },
  { stem: "lb-08.webp", label: "Classic side part with natural grey" },
  { stem: "lb-09.webp", label: "Sleek silk press on long hair" },
  { stem: "lb-10.webp", label: "Kids cut with a neat side part" },
  { stem: "lb-11.webp", label: "Copper colour melt in shoulder length hair" },
  { stem: "lb-12.webp", label: "Slick back with a high fade" },
  { stem: "lb-13.webp", label: "Layered shag with curtain bangs" },
  { stem: "lb-14.webp", label: "Loose romantic braids for an event" },
];

// The studio accordion (homepage §02) — 5 photo cards, default expanded
// is 03 Balayage on the original. Taglines are the original's, verbatim.
export const aboutServices = [
  { name: "Skin fade", line: "Sharp fades, blended by hand.", photo: "acc-skinfade.webp" },
  { name: "Curls", line: "Shape and definition for every curl pattern.", photo: "acc-curls.webp" },
  { name: "Balayage", line: "Hand painted colour that grows out softly.", photo: "acc-balayage.webp" },
  { name: "Beard", line: "Sculpted lines and a hot towel finish.", photo: "acc-beard.webp" },
  { name: "Long layers", line: "Movement for hair past the shoulders.", photo: "acc-longlayers.webp" },
];

// /about page content (research §2).
export const aboutPage = {
  heroTitle: ["A studio built for", "every head of hair."],
  heroIntro:
    "Since 2014 we have cut, coloured and groomed Brooklyn without labels. One open floor, one standard, every client.",
  heroPhoto: "ab-hero.webp",
  heroPhotoAlt: "Clients and stylists sharing the open floor at Scissor in warm afternoon light",
  storyHeading:
    "It started with one chair and a simple idea: a great cut should never depend on who you are. Ten years on, the chairs are full and the idea has not changed.",
  storyParagraphs: [
    "Nadia opened Scissor in a small Williamsburg storefront after years of watching friends get turned away or overcharged because of the way their hair grew. She hired a barber and a colourist on day one and put them on the same floor.",
    "Today the team is twelve strong, the price list still has no gender column, and every visit still starts with a proper conversation at the mirror.",
    "We built the salon we always wanted to walk into: calm, honest and open to everyone.",
  ],
  founderSignoff: "Nadia Clarke, founder",
  founderPhoto: "ab-nadia.webp",
  founderPhotoAlt: "Nadia Clarke, founder of Scissor, at the studio",
  promisesHeading: "Four promises, every visit.",
  promisesIntro: "The principles behind every cut, colour and conversation at Scissor.",
  promises: [
    { n: "01", title: "Priced by time, never by gender", line: "Every price is set by the service, the length of your hair and the minutes it takes. Nothing else." },
    { n: "02", title: "Consultation first", line: "Ten unhurried minutes at the mirror before anything is cut or coloured, so you know the plan and the price." },
    { n: "03", title: "Every texture, every person", line: "Our team trains across fades, coils, curls and fine straight hair, and keeps learning every season." },
    { n: "04", title: "Care beyond the chair", line: "Honest product advice and styling tips, so your hair looks as good at home as it does in the studio." },
  ],
  spaceHeading: "Designed to slow you down.",
  spaceIntro: "Natural light, warm wood and one open floor where the barber chairs sit next to the colour bar.",
  spacePhotos: [
    { label: "The barber floor", stem: "sp-floor.webp", alt: "The barber floor at Scissor with black chairs facing backlit arched mirrors" },
    { label: "The colour bar", stem: "sp-colourbar.webp", alt: "The colour bar with mixing bowls, brushes and foils on a stone topped oak counter" },
    { label: "Wash lounge", stem: "sp-wash.webp", alt: "The wash lounge with black basins, rolled towels and an olive tree" },
    { label: "Product shelf", stem: "sp-shelf.webp", alt: "Backlit oak shelves with amber hair care bottles and jars" },
    { label: "Reception", stem: "sp-reception.webp", alt: "The reception with a fluted black desk, brass pendant lights and a curved lounge" },
  ],
};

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
