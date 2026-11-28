# Original site research — scissor.framer.website

Source: the live original, **https://scissor.framer.website** (Framer site), read 28 Nov 2026
with Playwright (chromium-headless-shell via the local CONNECT relay) at desktop
1440×900 and mobile 390×844, plus full-text dumps of all 12 URLs. Every quote below
is copied verbatim from the rendered page. Prices are the original's **USD** prices
(the clone later converts them to BDT — do NOT copy BDT figures from the clone here).
All 12 URLs returned HTTP 200 except `/404`, which correctly returns HTTP 404.

Method notes: Framer renders interactive layers as separate absolutely-positioned
elements, so plain `el.click()` in JS often missed the trigger. The reliable probes
were real mouse clicks at element centres and the buttons' own `aria-label`s
(`Show or hide service details`, `Show or hide answer`, `Show photo 1/2/3`,
avatar buttons labelled with the reviewer's full name). Marquee speeds were measured
with `performance.now()` timestamps (nominal-time divisions undercount because each
sampled `evaluate` takes ~100–300 ms).

## 0. Global — nav, footer, CTA band, buttons, colours, deep links

### Navigation (desktop, every page — identical)
Dark, near-black sticky bar. Left: **Scissor** wordmark logo (image, alt "Scissor",
links `./#hero`). Centre links, exact labels + hrefs:

| Label | href |
|---|---|
| About | `./about` |
| Studio | `./#studio` — an **anchor on the homepage**, NOT a page. It scrolls to section 02 ("The studio"). On non-home pages the href is still `./#studio`, i.e. it resolves to e.g. `/about#studio`, where no such section exists. |
| Services | `./services` |
| Stylists | `./stylists` |
| Contact | `./contact` |

Right: primary button **"Book a chair →"** (arrow is an SVG icon, not text) → `./contact`.
Logo link href is `./#hero` (from a sub-page: `../#hero`).

Footer nav adds two more anchor links that are NOT in the top nav: **Reviews** `./#reviews`
and **FAQ** `./#faq`.

### Buttons
- Corner radius measured: **2px** on primary and outline buttons (essentially rectangular,
  NOT pill, NOT fully square 0). Height 50px. Primary "Book a chair" 168×50, cream
  background `rgb(247, 245, 240)`; outline "Explore services" 201×50, translucent
  background `rgba(245, 238, 230, 0.12)`. Primary buttons carry a `→` arrow SVG after
  the label ("Book a chair →", "Book this service →", "Book this look →",
  "Book your look →" — the arrow is an icon, it is not part of the text).
- Computed text colour on the anchor buttons came back as the browser default link
  blue `rgb(0, 0, 238)` — the visible text renders dark on the cream button; treat the
  exact text colour as not conclusively measured (the background and 2px radius are solid).
- Service-menu toggle buttons: 56×56 dark square, glyph `−` when the category is open
  (presumably `+` when closed), `aria-label="Show or hide service details"`.
- FAQ toggle buttons: `aria-label="Show or hide answer"`.
- Before/After tab buttons: `aria-label="Show photo 1"`, `"Show photo 2"`, `"Show photo 3"`.

### Colours (measured)
- Page background cream: `rgb(247, 245, 240)` = #F7F5F0.
- Hero H1: all white, same `rgb(247, 245, 240)`.
- Active Before/After tab text: dark `rgb(48, 44, 40)` = #302C28; inactive tabs:
  muted `rgb(107, 99, 91)` = #6B635B.
- A tan/brown accent is used for category names ("Cuts", "Colour"…) and for the
  second line of section H2s (e.g. "every head of hair." in the menu H2) — seen in
  screenshots; exact hex NOT numerically measured.
- Section label chips: black square with the section number + white label box
  (e.g. `03` + `Service menu`), as seen in screenshots.

### Footer (identical on every page)
CTA band first: H2 **"Ready for your next cut?"** + button **"Book a chair"** → `./contact`.
Then the footer proper:

> A hair studio in Brooklyn. Cuts, colour and grooming for every head of hair.
>
> **Explore** — About · Studio · Services · Stylists · Reviews · FAQ · Contact
>
> **Visit** — 214 Wythe Ave, Brooklyn, NY 11249 (links to
> `https://www.google.com/maps/search/?api=1&query=214+Wythe+Ave+Brooklyn+NY+11249`)
> — Tue to Sun, 9 am to 8 pm
>
> **Contact** — (718) 555 0147 (`tel:+17185550147`) · hi@scissorhair.com
> (`mailto:hi@scissorhair.com`) · Instagram (`https://www.instagram.com/`)
>
> **© 2026 Scissor Hair Studio. All rights reserved.** · Privacy (`./privacy`) · Terms (`./terms`)
>
> Cuts, colour and grooming in Brooklyn
>
> Create a free website with Framer, the website builder loved by startups, designers and agencies. (link to `https://www.framer.com`)

There is NO "Made in Framer" text line in the footer copy. Framer shows its own
floating **"Made in Framer"** pill badge at the bottom-right of the viewport — that is
a Framer overlay, not part of the site's design/copy. The big footer wordmark is an
image (see "Original image URLs").

### Deep-link query params (set by interaction, read the state)
- Service menu: `?open-service=s1` (Cuts) / `s2` (Colour) / `s3` (Grooming) / `s4` (Care).
  Clicking a category sets the param; clicking Cuts (the default) clears it back to the
  plain URL. On load, `?open-service=s3` did **not** open Grooming in one test (Cuts
  still open) — see Open Questions.
- FAQ: `?open-question=q1`…`q6`. Clicking a question sets the param; clicking the
  already-open question closes it and clears the param to `?open-question=` (empty).
  Q1 is open by default on load with NO param in the URL.
- The most-booked hero card and "Explore services" link to `./#services`; the
  "Book this service" / "Book this look" / "Book your look" / "Book with a stylist"
  links are all `tel:+17185550147` (phone links, not form anchors).

### Page titles + meta descriptions (exact)
- `/` — title: `Scissor | Hair Salon in Brooklyn, Cuts and Colour` — meta: `Scissor is a hair studio in Williamsburg, Brooklyn. Cuts, skin fades, colour and grooming for every head of hair. Book your chair today.`
- `/about` — `About Scissor | Hair Studio in Brooklyn` — `Meet Scissor, a Brooklyn hair studio where barbers and colourists share one floor. Read our story, our values and meet the team behind every chair.`
- `/services` — `Services and Prices | Scissor Hair Studio Brooklyn` — `Haircuts, skin fades, colour, balayage, beard grooming and treatments for every head of hair. See Scissor prices, add ons and book your appointment in Brooklyn.`
- `/stylists` — `Our Stylists | Scissor Hair Studio Brooklyn` — `Meet the barbers and colourists at Scissor in Brooklyn. See each stylist's specialties and recent work, then book the person who fits your hair.`
- `/contact` — `Contact and Book | Scissor Hair Studio Brooklyn` — `Book an appointment at Scissor in Williamsburg, Brooklyn. Find our address, opening hours and walk in times, or send a request and we confirm within the hour.`
- `/privacy` — `Privacy Policy | Scissor Hair Studio Brooklyn` — `How Scissor Hair Studio in Brooklyn collects, uses and protects your details when you book an appointment or visit our website. Read our privacy policy.`
- `/terms` — `Terms of Service | Scissor Hair Studio Brooklyn` — `Booking, cancellation, pricing and gift card terms for Scissor Hair Studio in Brooklyn. Read them before your visit, or email us with any questions.`
- `/404` — `Page Not Found | Scissor Hair Studio Brooklyn` — `This page has moved or no longer exists. Head back to the Scissor home page to see our services, meet the stylists or book a chair in Brooklyn.`
- `/stylists/priya-shah` — `Priya Shah | Stylist at Scissor Hair Studio` — `Shapes long hair for movement and teaches every client how to style it at home. Book an appointment with Priya Shah at Scissor, a hair studio in Brooklyn.`
- `/stylists/jonah-kim` — `Jonah Kim | Stylist at Scissor Hair Studio` — `Cuts curls dry and crops with scissors, so every texture keeps its natural movement. Book an appointment with Jonah Kim at Scissor, a hair studio in Brooklyn.`
- `/stylists/ava-laurent` — `Ava Laurent | Stylist at Scissor Hair Studio` — `Leads the colour bar and mixes every shade by eye, from soft gloss to full change. Book an appointment with Ava Laurent at Scissor, a hair studio in Brooklyn.`
- `/stylists/marcus-reid` — `Marcus Reid | Stylist at Scissor Hair Studio` — `Twelve years behind the chair, known for razor sharp fades and beards that grow out clean. Book an appointment with Marcus Reid at Scissor, a hair studio in Brooklyn.`

No other pages or links exist on the site. Every footer/nav/button link resolves to one
of the 11 public URLs above, an in-page anchor (`#hero`, `#studio`, `#services`,
`#reviews`, `#faq`), `tel:+17185550147`, `mailto:hi@scissorhair.com`,
`https://www.instagram.com/`, the Google Maps address link, or `https://www.framer.com`.

---

## 1. Homepage `/` — sections in order

Sections are numbered 01–11 with label chips. Full copy per section follows.

### 01 · Hero
- Pill above the H1: **"01 — Hair studio, Brooklyn"** (the "01" is a separate element;
  the pill text itself reads "Hair studio, Brooklyn").
- H1 (exact): **"The art of great hair."** — ALL lines white `rgb(247, 245, 240)`,
  112px desktop / 54px mobile. There is NO tan line: the earlier "great hair. tan"
  report was the clone's bug, not the original. The H1 sits OVER the full-bleed hero
  photo (hero image 1408×868 at 1440 viewport, x16 y16, i.e. 16px inset from the
  viewport edges, photo behind the text).
- Subcopy: **"Cuts, colour and grooming for every head of hair. Tailored to your
  texture, your lifestyle and the look you actually want."**
- Buttons: **"Book a chair"** → `./contact` (primary, cream) · **"Explore services"**
  → `./#services` (outline, translucent).
- Most-booked card (a link to `./#services`): label **"Most booked this week"**,
  title **"Skin fade and beard"**, line **"45 min, from $55"**, with a 96×96 thumbnail
  photo at bottom-left of the hero (x120 y726): a client with a fresh skin fade and
  shaped beard (see image URLs). Note this combo (45 min, from $55) is NOT one of the
  menu services — the menu's "Skin fade" alone is from $45 / 40 min and "Cut and beard"
  is from $70 / 60 min.
- Hero photo: full-bleed rotator, 3 photos (see "Hero rotator" below).

### Service ticker (directly under the hero)
One row, 7 items, repeated ×2 for the loop, moving **LEFT**:

> Skin fades · Balayage · Beard sculpts · Silk press · Colour correction ·
> Hot towel shaves · Kids cuts

**Measured precisely (timestamped, `performance.now()`, mouse parked away):**
one set ≈ **1,671 px** wide; speed ≈ **34.7 px/s** (Δtransform 1,055.6 px over
30.45 s); loop ≈ **48 s** (1,671 ÷ 34.7). Per-2 s intervals ranged 26–40 px/s, so
the speed is not perfectly constant — report ~35 px/s, loop ~48 s.
**Hover does NOT pause it:** with the mouse parked on the ticker strip it kept
moving at ~37 px/s (measured over 8 s incl. a wrap). No CSS animation is involved
(`animationName: none`); the track is JS-driven (Framer Motion `transform:
translateX`, child transform sampled directly). The strip is `overflow: clip`,
1440 px wide, 85 px tall; track `scrollWidth` ≈ 3,227 px (two copies).
Earlier nominal-time runs gave 27–39 px/s — those undercount because each sample
costs ~100–300 ms; the timestamped 34.7 px/s is the reliable figure.

### 02 · The studio (id `#studio`)
- Label: `02` · **"The studio"**
- H2: **"Fades and finger waves, beards and balayage. One studio, one standard, and
  every head of hair treated with the same care."**
- Stat line: **"4.9 from 980+ Google reviews"** — this is the ONLY stat line here.
  There is NO "12 stylists / 66 hrs" line on the original (that was clone-invented;
  "Twelve stylists, one open floor" appears in the body copy below, but not as a
  "12 / 66" stat).
- Body: **"Twelve stylists, one open floor. Every visit starts with a real
  consultation at the mirror, so you know the plan and the price before we begin."**
- Button: **"Book a consultation"** → `tel:+17185550147`.
- Accordion (5 photo cards in one 1240×600 row at x100): full-bleed cover photos,
  collapsed card 186 px wide, expanded card 447 px wide. **Default expanded card is
  03 Balayage.** Collapsed cards show the number + the name written **vertically
  (bottom-to-top), white over the photo**, with a small tan square marker before the
  number. The expanded card shows the name horizontally, larger, bottom-left, with
  its tagline underneath, over a dark gradient at the bottom of the photo.
  - 01 **Skin fade** — tagline: "Sharp fades, blended by hand." — photo: barber
    finishing a skin fade on a man with a short beard.
  - 02 **Curls** — tagline: "Shape and definition for every curl pattern." — photo:
    stylist shaping defined natural curls on a smiling woman.
  - 03 **Balayage** — tagline: "Hand painted colour that grows out softly." — photo:
    long wavy hair with soft honey balayage seen from behind.
  - 04 **Beard** — tagline: "Sculpted lines and a hot towel finish." — photo: man
    with a sculpted full beard and a hot towel on his shoulder.
  - 05 **Long layers** — tagline: "Movement for hair past the shoulders." — photo:
    woman with long layered hair in soft waves.
  - Interaction (measured, with a caveat): hovering a card's image centre expanded
    it once (Skin fade expanded on the first real hover), but later hovers/clicks on
    other card images in the same session did NOT switch the expanded card (Balayage
    stayed expanded in two further probes; a synthetic `mouseover` dispatched on the
    card container did switch it, one step behind). On mobile the accordion is a
    vertical list with **all five taglines visible at once** — no expansion needed.
    Treat "hover-to-expand" as the intended interaction, but the exact
    hover-vs-click behaviour in a real browser could not be fully pinned down in
    headless runs — see Open Questions.

### 03 · Service menu (id `#services`)
- Label: `03` · **"Service menu"**
- H2: **"One menu for every head of hair."** (second line rendered in the tan accent
  in screenshots)
- Intro: **"Prices start from the time your service takes. Your stylist confirms the
  final price at consultation, before a single snip."**
- Four categories, **single-open accordion**: opening one collapses the others.
  Default open on load: **01 Cuts** (URL has no param). Clicking a category sets
  `?open-service=s1|s2|s3|s4` in the URL; clicking Cuts again clears the param.
- **Collapsed category state (exact, measured):** a 1240×156 px header row only —
  small number at left (`01`), the category name in large tan type (`Cuts`), and the
  tag pills as small cream pills (`Fades` `Crops` `Long layers`), plus the 56×56 dark
  toggle square at the right (x1284). **No cover photo, no summary text, no prices,
  no subtotal in the collapsed state.** (The clone's collapsed state showing a cover
  photo + "from" + subtotal is a clone deviation, not the original.)
- **Open category state (exact, from the Cuts screenshot):** the same header row,
  then below it the cover photo on the left (502×440) and on the right the category
  intro paragraph, then one row per service (service name left, `from $XX`
  right-aligned, duration in smaller muted type under the price, description under
  the name), hairline dividers between services, and a dark **"Book this service →"**
  button at the bottom (a `tel:+17185550147` link).
- There are NO subtotals anywhere on the original menu (the "$240 / $730" subtotals
  were clone dev notes, not original copy).

#### 01 Cuts — chips: Fades · Crops · Long layers
Intro: **"Precision cuts for every length and texture, finished the way you actually
wear it."** Cover photo: stylist cutting a man's textured hair with scissors and a comb.

| Service | Description | Price | Duration |
|---|---|---|---|
| Signature cut | Consultation, wash, precision cut and finish. | from $65 | 45 min |
| Skin fade | Clipper fade blended by hand, with a sharp line up. | from $45 | 40 min |
| Long cut and blow dry | For hair past the shoulders, shaped and finished with a round brush. | from $85 | 75 min |
| Kids cut | Under twelve, any style, patience included. | from $35 | 30 min |

#### 02 Colour — chips: Balayage · Gloss · Grey blending
Intro: **"Colour mixed for your skin tone and the light you live in, from a soft gloss
to a full change."** Cover photo: colourist painting balayage onto long hair.

| Service | Description | Price | Duration |
|---|---|---|---|
| Full colour | One rich shade from root to tip, glossed for shine. | from $140 | 2 hrs |
| Balayage | Hand painted lightness that grows out softly. | from $220 | 3 hrs |
| Grey blending | Natural coverage that keeps a little of your grey. | from $75 | 1 hr |
| Gloss refresh | A shine and tone top up between colour visits. | from $55 | 40 min |

#### 03 Grooming — chips: Beard · Shave · Line up
Intro: **"Beard work and shaves from barbers who take their time, with hot towels as
standard."** Cover photo: barber trimming a man's beard line in a reclined chair.

| Service | Description | Price | Duration |
|---|---|---|---|
| Beard sculpt | Trim, shape, hot towel and conditioning oil. | from $35 | 30 min |
| Hot towel shave | A classic straight razor shave with two hot towels. | from $50 | 40 min |
| Line up and tidy | Edges, neckline and a quick refresh between cuts. | from $25 | 20 min |
| Cut and beard | A full haircut plus a beard sculpt in one visit. | from $70 | 60 min |

#### 04 Care — chips: Gloss · Keratin · Scalp
Intro: **"Treatments that repair, smooth and protect your hair between appointments."**
Cover photo: stylist massaging a nourishing treatment into a client's scalp at a
backwash basin.

| Service | Description | Price | Duration |
|---|---|---|---|
| Gloss treatment | A shine and tone refresh for any colour. | from $45 | 30 min |
| Keratin smoothing | Frizz control that lasts up to three months. | from $180 | 2 hrs |
| Scalp ritual | Exfoliation, massage and a nourishing mask. | from $60 | 40 min |
| Bond repair | Strengthening treatment for colour treated hair. | from $65 | 45 min |

Menu totals (derived, not shown on the site): Cuts 4 services from $35–$85;
Colour 4 services from $55–$220; Grooming 4 from $25–$70; Care 4 from $45–$180.
All 16 services = the full menu. Cross-check vs the earlier BDT decision: the
original's 8 "headline" services were Skin fade $45/40min, Signature cut $65/45min,
Long layers (Long cut and blow dry) $85/75min, Kids cut $35/30min, Full colour
$140, Balayage $220, Grey blending $75, Gloss refresh $55 — these match the menu above.

### 04 · Why Scissor
- Label: `04` · **"Why Scissor"**
- H2: **"Four reasons people stay."**
- Intro: **"Clients come for one great cut and stay for years. Here is what makes a
  chair at Scissor different."**
- Button: **"Book a chair"** → `./contact`.
- Four cards, stacked vertically, each with a photo (608×448, right side) + number,
  heading, text, and 3 pills. Photos are present on every card (mapped by vertical
  order):
  - **01 / 04 — Consultation first** — "Every visit starts with ten unhurried minutes
    at the mirror. We agree on the look, the time and the price before we begin." —
    Pills: Face shape · Texture check · Clear pricing — Photo: stylist checking a
    client's curls during a consultation in the salon.
  - **02 / 04 — Every hair type, every person** — "Fades, coils, fine straight hair
    or thick curls. Our barbers and colourists train across every texture, so nobody
    is turned away." — Pills: Barbers · Colourists · Curl specialists — Photo: barber
    cutting textured curls next to a stylist blow drying short grey hair.
  - **03 / 04 — Products we trust** — "Professional, low tox colour and care,
    matched to your hair and explained so you can keep it looking good at home." —
    Pills: Low tox · Salon grade · Cruelty free — Photo: amber bottles, a paddle
    brush and a comb on a backlit oak shelf.
  - **04 / 04 — A calm, open studio** — "Natural light, good music and no rush. One
    open floor where everyone books by the service, never by who they are." —
    Pills: Open floor · Walk ins · Free coffee — Photo: client relaxing with a
    coffee while a stylist works on her hair in a calm, open studio.

### 05 · Transformations (Before/After)
- Label: `05` · **"Transformations"**
- H2: **"Real results, side by side."**
- Intro: **"Drag the handle to compare. Every result comes from our own chairs,
  photographed in the studio on the day."**
- Tabs (buttons, `aria-label="Show photo 1/2/3"`, numbers as superscripts 01/02/03,
  active tab underlined, dark `rgb(48, 44, 40)`; inactive tabs muted
  `rgb(107, 99, 91)`): **Skin fade and beard 01 · Brunette to soft blonde 02 ·
  Curl reshape 03**.
- **Default state on load: tab 01 "Skin fade and beard" is selected AND its content
  shows — they agree. There is no default-tab bug on the original** (the
  "Brunette selected, skin-fade content" bug was the clone's).
- Frame: **781 × 625 px (aspect 1.25, i.e. 5:4)** at x100 (viewport-relative y217
  when scrolled into view), `cursor: ew-resize` over the whole frame. The two photos
  are CSS background images (not `<img>`), both 781×625.
- Handle: **white circle, 44×44 px, `border-radius: 50%`, `background: rgb(255, 255,
  255)`, `border: 2px solid rgba(255, 255, 255, 0.2)`**, containing two black chevron
  SVGs (`‹` and `›`). It sits on a 2 px white vertical divider line at the centre
  of the frame (divider x≈490, frame x100–881, centre 490.5; handle centre y≈530,
  frame centre y≈529.5). "Before" pill top-left (76×32, dark pill), "After" pill
  top-right (65×32, dark pill). **Dragging works**: dragging the handle from x490 to
  x300 moved the divider to x300.
- **Slider position persists across tabs**: after dragging the divider to x300 and
  switching to tab 2 then tab 3, the divider stayed at x300 — it does NOT reset.
- The before/after pair for tab 1 is the SAME man in the same chair/background
  (left: overgrown long hair; right: sharp fade) — the earlier "skin-fade pair
  mismatched (different men)" note described the clone's images, not the original's.
- Details panel (right of the frame), per tab:
  - **Tab 1 — Skin fade and beard.** Title: **"From overgrown to sharp"**.
    Body: **"A low skin fade blended into textured length on top, with the beard
    shaped to match the jawline."** Service: **Skin fade and beard sculpt** · Time in
    chair: **70 min** · Stylist: **Marcus, senior barber**.
  - **Tab 2 — Brunette to soft blonde.** Title: **"Brunette to soft blonde"**.
    Body: **"Hand painted balayage lifted in two sessions, then glossed to a warm
    honey tone that grows out without harsh lines."** Service: **Balayage and gloss** ·
    Time in chair: **3 hrs 30 min** · Stylist: **Ana, colour director**.
  - **Tab 3 — Curl reshape.** Title: **"Curl reshape"**. Body: **"A dry cut curl by
    curl to remove weight and bring back shape, finished with a hydrating
    treatment."** Service: **Curl cut and treatment** · Time in chair: **90 min** ·
    Stylist: **Theo, curl specialist**.
  - Each tab ends with the button **"Book this look"** → `tel:+17185550147`.
  - NOTE — inconsistency in the original itself: tabs 2 and 3 credit stylists
    **"Ana"** and **"Theo"**, who appear nowhere else on the site (the team is Priya,
    Jonah, Ava, Marcus). Reproduce as-is; do not "fix" it to Ava/Jonah.

### Hero rotator (measured, 32 s of 1 s samples)
- 3 photos, cycle order (observed): **(1) stylist blow drying a client's long wavy
  hair in front of a backlit arched mirror → (2) open salon floor with a barber
  trimming a beard and a colourist applying foils → (3) barber giving a young man a
  skin fade in a warm salon with backlit arched mirrors → back to (1)**. The photo
  visible at first paint varies with load timing; the cycle order is fixed.
- **Hold ≈ 5 s per photo** (new photo starts appearing every 5 s: transitions at
  ~3 s, ~8 s, ~13 s, ~18 s, ~23 s, ~28 s in the sample run).
- **Crossfade ≈ 2 s**: both the outgoing and incoming photos are in the DOM with
  opacity 1 for ~2 s around each transition (it is a crossfade, not a hard cut).
- **Slow zoom OUT, yes**: each photo's scale falls from **1.08 → 1.00** over its
  5 s hold (`transform: matrix(1.08…) → matrix(1.00…)`; rendered width 1520 px →
  1408 px). It is a zoom-out, not a zoom-in.
- The rotator swaps the single hero `<img>`'s `src` (with a second `<img>` mounted
  during the crossfade); the photos are the original's own 1920 px-class files
  (largest srcset variant 2752×1536 — see image URLs).

### 06 · Meet the stylists
- Label: `06` · **"Meet the stylists"**
- H2: **"The hands behind every chair."**
- Intro: **"Barbers and colourists who train together and share one floor. Book the
  person, not just the service."**
- Button: **"Book with a stylist"** → `tel:+17185550147`.
- Layout on the homepage: **staggered 2-column grid** — Priya (x626, y7765) and Ava
  (x995, y7905) on the first row, Jonah (x626, y8358) and Marcus (x995, y8498) on
  the second; the right column sits **140 px lower** than the left (staggered, not a
  straight row). Portraits 345×460. **No booking counts anywhere** on the stylist
  cards (no "120 bookings" or similar — that was never on the original).
- The four stylists (each card links to its detail page):
  - **Senior stylist — Priya Shah** — "Long layers and blow dries" → `./stylists/priya-shah`
  - **Barber and stylist — Jonah Kim** — "Textured crops and curls" → `./stylists/jonah-kim`
  - **Colour director — Ava Laurent** — "Balayage and lived in colour" → `./stylists/ava-laurent`
  - **Senior barber — Marcus Reid** — "Skin fades and beard sculpts" → `./stylists/marcus-reid`
- (On `/stylists` the same four are a straight row of 4, 292×389 portraits, all at
  the same y — see the `/stylists` section below.)

### 07 · Your visit
- Label: `07` · **"Your visit"**
- H2: **"From first hello to the final mirror."**
- Intro: **"Four simple steps, no rush and no surprises. Here is how every visit to
  Scissor works."**
- Button: **"Book a chair"** → `./contact`.
- Four step cards in a row, each with a photo (286×185) on top, then step number,
  name, text, duration:
  - **Step 01 — Book** — "Pick a service and a stylist online or by phone. We confirm
    within the hour." — **2 minutes** — Photo: client booking on a phone at the
    reception desk next to a coffee.
  - **Step 02 — Consult** — "Ten minutes at the mirror to agree on the look, the time
    and the price." — **10 minutes** — Photo: stylist and client agreeing on the look
    at the mirror.
  - **Step 03 — Create** — "Your stylist gets to work while you relax with a coffee
    and good music." — **45 to 180 minutes** — Photo: barber cutting a client's hair
    at a backlit arched mirror.
  - **Step 04 — Care** — "Leave with a styling tip, the right products and a rebook
    date that suits you." — **5 minutes** — Photo: stylist recommending a hair care
    product to a client at the reception desk.

### 08 · Client reviews (id `#reviews`)
- Label: `08` · **"Client reviews"**
- H2: **"4.9 from 980+ Google reviews"**
- **The 4 featured reviewers (full long quotes, exact text).** One is featured at a
  time with a large portrait (483×569) on the right; the quote, name, service line
  and large portrait **change in sync** (verified: all four change in the same 1 s
  sample). Auto-advance: **hold ≈ 7 s per review**, order **Sofia → Kwame → Leah →
  Daniel → Sofia → …** (change points at t=3, 9, 16, 23, 30, 37, 44 s in a 45 s
  sample with no clicks — the first interval was 3 s only because sampling started
  mid-hold).
  1. **Sofia Russo — Balayage with Ava** — *"Ava listened, mixed, tested and nailed
     it. My balayage still looks soft three months later."* — Portrait: Sofia Russo
     with soft honey balayage waves.
  2. **Kwame Asante — Cut and kids cut** — *"My son and I book back to back on
     Saturdays. Same chairs, same care, and we both walk out happy."* — Portrait:
     Kwame Asante and his son with fresh haircuts.
  3. **Leah Martin — Curl cut with Jonah** — *"Finally a salon where curly hair is
     not treated like a problem. Jonah gets my curls right every single time."* —
     Portrait: Leah Martin with defined natural curls.
  4. **Daniel Okafor — Skin fade with Marcus** — *"I have been to a lot of barbers.
     Marcus is the first one who asked how I actually wear my hair before picking
     up the clippers."* — Portrait: Daniel Okafor smiling with a fresh skin fade.
  - The same Daniel quote also appears as the featured review on `/stylists`.
- **Avatar buttons: PHOTOS, not initials.** Four round photo buttons in a row
  (button 64×64, photo 56×56, `border-radius: 100px` on both), `aria-label` =
  the reviewer's full name ("Daniel Okafor", "Sofia Russo", "Kwame Asante",
  "Leah Martin"). Clicking one **selects that reviewer** (verified: clicking Sofia's
  avatar switched the featured review from Daniel to Sofia within 2 s and it stayed
  through +6 s, i.e. the click resets the 7 s timer). Earlier confusion in probing
  was the auto-rotation firing during short waits, not a desync.
- **Review pills (the short-title strip under the featured review): STATIC, not a
  marquee.** 7 pills, each a short title + short name:
  `Best fade in Brooklyn` — Daniel O. · `My colour has never looked this soft` —
  Sofia R. · `They actually listen` — Priya K. · `Kids cut without the tears` —
  Kwame A. · `Curls finally done right` — Leah M. · `Worth every minute` — Tom H. ·
  `Calm, kind and so skilled` — Mina L.
  Measured twice with timestamps (14 s + 20 s): the strip's child transform was
  frozen (`matrix(1,0,0,1,-33.657,0)` then `-37.911` in an earlier run) and the
  first pill's x stayed at 14.3 / 36 px. The strip is wider than the viewport
  (`scrollWidth` 2,251 px vs 1,440 px client width) and rests slightly offset, so
  it is presumably horizontally scrollable/draggable by the user — but it does NOT
  auto-scroll. (A single early reading of ~10.5 px/s was a transient while the strip
  was animating into place after scrolling to the section; at rest it is static.)
  Note: Priya K., Tom H. and Mina L. have pills but NO long quote or portrait in
  the 4-reviewer rotation; what (if anything) clicking a pill does was not
  established — see Open Questions.

### 09 · Lookbook
- Label: `09` · **"Lookbook"**
- H2: **"Fresh from the chair."**
- Intro: **"A rolling look at recent cuts, colour and grooming from our floor. Scroll
  to flip through the latest work."**
- Button: **"Book your look"** → `tel:+17185550147`.
- **14 images** in the DOM (confirmed by count), arranged as a **fan / arc**: the
  centre card is largest and front-most (320×439, ~0° rotation, scale ~1.00) and
  the cards shrink and rotate further toward both edges (down to ~202×248, scale
  ~0.49, rotation ~±7°), fanning out left and right beyond the viewport (x from
  about −1157 to +2667). It is a horizontal scroll/drag strip ("Scroll to flip
  through the latest work").
- **No counter text** — there is no "Showing look X of 14" or similar anywhere
  (that was a clone dev note, not original copy).
- The 14 looks, in DOM order (alt text = the look): Textured crop with a soft fade ·
  Long balayage waves · Skin fade with a sharp line up · Glossy chestnut bob ·
  Sculpted beard and taper · Natural curls shaped with a dry cut · Short textured
  pixie cut · Classic side part with natural grey · Sleek silk press on long hair ·
  Kids cut with a neat side part · Copper colour melt in shoulder length hair ·
  Slick back with a high fade · Layered shag with curtain bangs · Loose romantic
  braids for an event. (URLs in "Original image URLs".)

### 10 · FAQ (id `#faq`)
- Label: `10` · **"FAQ"**
- H2: **"Questions, answered."**
- Intro: **"Cannot find what you are looking for? Call the studio and we will
  happily help."** + link-button **"Call the studio"** → `tel:+17185550147`.
- Single-open accordion, **Q1 open by default on load**; clicking a question opens
  it (URL becomes `?open-question=qN`); clicking the open question closes it
  (URL becomes `?open-question=` empty, no answer shown). Toggle buttons
  `aria-label="Show or hide answer"`. All six Q&As, exact:
  1. **"Do you charge differently for men and women?"** — "No. Our prices are set by
     the service, the length of your hair and the time it takes, never by gender."
  2. **"How do I book an appointment?"** — "Call the studio or book online. Pick your
     service and stylist and we confirm within the hour."
  3. **"Do you take walk ins?"** — "Yes, every morning from 9 am until noon,
     depending on chair availability. Booking ahead is the best way to see your
     favourite stylist."
  4. **"How long does a colour appointment take?"** — "Most colour services take
     between one and three hours. Your stylist gives you an exact time at your
     consultation."
  5. **"Which products do you use?"** — "Professional, low tox colour and care brands
     that suit every hair type. We always tell you what we use and why."
  6. **"What is your cancellation policy?"** — "Please give us 24 hours notice to
     cancel or move your appointment, so we can offer the chair to someone else."

### 11 · Booking (id: "Booking", heading "Book your chair.")
- Label: `11` · **"Booking"**
- H2: **"Book your chair."**
- Intro: **"Send a request and we will confirm your time within the hour. Prefer to
  talk? Call the studio."**
- Left column (studio info): **"Visit us"** — 214 Wythe Ave, Brooklyn · **"Opening
  hours"** — Tue to Sun, 9 am to 8 pm · **"Call"** — (718) 555 0147 · **"Email"** —
  hi@scissorhair.com · button **"Call the studio"** → `tel:+17185550147`.
- Form (heading H3: **"Request an appointment"**; note above the fields:
  **"Fields marked with a star are required."**):
  - **Name \*** — text input, `name="name"`, placeholder `Your full name`, required.
  - **Phone \*** — text input, `name="phone"`, placeholder `(718) 555 0100`, required.
  - **Email \*** — email input, `name="email"`, placeholder `you@email.com`, required.
  - **Preferred date** — date input (`type="date"`), `name="preferred-date"`, NOT required.
  - **Service \*** — dropdown button (opens a list), `name="service"`, placeholder
    button label **"Choose a service"**, required. Options (complete list, in order):
    **Cut and style · Skin fade · Colour · Balayage · Beard and shave · Treatment**
    (6 options — these are broad groups, NOT the 16 menu services).
  - **Preferred stylist** — dropdown button, `name="stylist"`, placeholder button
    label **"No preference"**, NOT required. Options (complete list, in order):
    **No preference · Marcus Reid · Ava Laurent · Jonah Kim · Priya Shah**.
  - **Anything we should know?** — textarea, `name="message"`, placeholder
    `Hair type, the look you want, or questions`, NOT required.
  - **There is NO Time field.** (No time input exists anywhere in the form.)
  - The form also contains extra hidden inputs (`website`, `company`, `subject`,
    `title`, `description`, `feedback`, `notes`, `details`, `remarks`, `comments`)
    that are not visible fields — presumably Framer form internals; the visible
    fields are the seven above.
- Submit button: the button's label while the form is incomplete reads
  **"Please fill in the required fields"** and it is NOT `disabled` in the DOM
  (`disabled: false`). After filling every required field (real typing + picking a
  service) the label **still** read "Please fill in the required fields" in the
  probe, yet clicking it submitted the form: the label changed to **"Sending your
  request"** and within ~2 s the form area showed the confirmation
  **"Thanks, we will call you soon"**. (Two test submissions were made during this
  research — name "Research Test", test@example.com, service "Skin fade" — both
  clearly labelled as research probes. The confirmation text above is what the
  clone must reproduce.)
- The identical booking section (same headings, info, fields, button) appears on
  `/`, `/services`, `/stylists`, and all four stylist detail pages. `/about`,
  `/contact`, `/privacy`, `/terms`, `/404` do NOT have the booking form (contact has
  its own booking section — see below — which is the same form; about/privacy/terms/
  404 have no form at all).

---

## 2. `/about` — sections in order

- **01 · Hero.** H1: **"A studio built for"** + **"every head of hair."** (two lines).
  Intro: **"Since 2014 we have cut, coloured and groomed Brooklyn without labels.
  One open floor, one standard, every client."** Button: **"Book a chair"** →
  `./contact`. Hero photo (full-bleed, 1408×868): clients and stylists sharing the
  open floor at Scissor in warm afternoon light.
- **02 · Our story.** H2: **"It started with one chair and a simple idea: a great cut
  should never depend on who you are. Ten years on, the chairs are full and the idea
  has not changed."** Body (3 paragraphs + sign-off):
  - "Nadia opened Scissor in a small Williamsburg storefront after years of watching
    friends get turned away or overcharged because of the way their hair grew. She
    hired a barber and a colourist on day one and put them on the same floor."
  - "Today the team is twelve strong, the price list still has no gender column, and
    every visit still starts with a proper conversation at the mirror."
  - "We built the salon we always wanted to walk into: calm, honest and open to
    everyone."
  - Sign-off: **"Nadia Clarke, founder"** (with her portrait, 540×674).
- **03 · What we stand for.** H2: **"Four promises, every visit."** Intro: **"The
  principles behind every cut, colour and conversation at Scissor."**
  - **01 — Priced by time, never by gender** — "Every price is set by the service,
    the length of your hair and the minutes it takes. Nothing else."
  - **02 — Consultation first** — "Ten unhurried minutes at the mirror before
    anything is cut or coloured, so you know the plan and the price."
  - **03 — Every texture, every person** — "Our team trains across fades, coils,
    curls and fine straight hair, and keeps learning every season."
  - **04 — Care beyond the chair** — "Honest product advice and styling tips, so your
    hair looks as good at home as it does in the studio."
- **04? · The space.** (Label number not captured for this block; heading:)
  H2: **"Designed to slow you down."** Intro: **"Natural light, warm wood and one
  open floor where the barber chairs sit next to the colour bar."** Five labelled
  photos: **(A) The barber floor** — the barber floor at Scissor with black chairs
  facing backlit arched mirrors (610×576) · **(B) The colour bar** — the colour bar
  with mixing bowls, brushes and foils on a stone topped oak counter (295×256) ·
  **(C) Wash lounge** — the wash lounge with black basins, rolled towels and an olive
  tree (295×256) · **(D) Product shelf** — backlit oak shelves with amber hair care
  bottles and jars (295×256) · **(E) Reception** — the reception with a fluted black
  desk, brass pendant lights and a curved lounge (295×256).
- **Meet the stylists** (same block as homepage 06: same H2 "The hands behind every
  chair.", same intro, same 4 stylist cards, staggered 2-column layout, button
  "Book with a stylist" → tel).
- Footer CTA + footer (same as global).

## 3. `/services` — sections in order (same menu as the homepage)
- **01 · Hero.** H1: **"Every service,"** + **"priced fairly."** Intro: **"One menu
  for everyone. Prices are set by the service and the time it takes, and your
  stylist confirms everything at consultation."** Button: **"Book a chair"** →
  `./contact`. Hero photo (1408×868): tools for every service laid out on a light
  oak counter: scissors, clippers, a razor… (alt truncated in dump; full alt in
  image URLs).
- **02 · Service menu.** Identical component to homepage section 03: same H2
  **"One menu for every head of hair."**, same intro, same 4 categories, same 16
  services/prices/durations, same cover photos, same collapsed rows (1240×156),
  same default open = Cuts. It is the SAME menu, not a different layout.
- **03 · Add-ons.** H2: **"Make it a little extra."** Intro: **"Add any of these to
  a cut or colour. Just mention it when you book or at your consultation."**
  (Add-ons exist ONLY on `/services`, not on the homepage.)

  | Add-on | Description | Price | Duration |
  |---|---|---|---|
  | Scalp massage | Ten minutes of pressure point massage with warm oil. | + $15 | 10 min |
  | Gloss top up | A quick shine and tone refresh with any cut. | + $25 | 15 min |
  | Beard oil finish | Hot towel, conditioning oil and a soft brush out. | + $10 | 5 min |
  | Brow tidy | A clean up and shape for any brow. | + $12 | 10 min |
  | Deep condition | A moisture mask while you process or rest. | + $20 | 15 min |
  | Hair design | Simple clipper lines or patterns, drawn freehand. | + $15 | 15 min |

- **04 · Your visit.** Same 4 steps as homepage section 07 (same copy, same photos).
- **05 · FAQ.** Same 6 Q&As as homepage section 10 (same copy; Q1 open by default).
- **06 · Booking.** Same booking section as homepage section 11 (same copy, fields,
  dropdown options, submit/confirmation behaviour).
- Footer CTA + footer.

## 4. `/stylists` — sections in order
- **01 · Hero.** H1: **"Stylists"** + **"The team behind"** + **"every chair."**
  (H1 reads "The team behind every chair." — the page's first heading line is
  "Stylists" as the label.) Intro: **"Barbers and colourists who train together and
  share one floor. Choose a stylist to see their work and book."** Button:
  **"Book a chair"** → `./contact`. Hero photo (1408×868): the Scissor stylists
  together on the salon floor in front of the arched mirrors.
- **02 · The team.** H2 (label text): **"Select a stylist to see their profile and
  recent work."** Four cards in a **straight row** (292×389 portraits, all at the
  same y — NOT staggered like the homepage): Priya Shah (Senior stylist, Long layers
  and blow dries), Jonah Kim (Barber and stylist, Textured crops and curls),
  Ava Laurent (Colour director, Balayage and lived in colour), Marcus Reid (Senior
  barber, Skin fades and beard sculpts). Each card links to its detail page.
- **03 · Client reviews.** Same component as homepage section 08: H2 "4.9 from 980+
  Google reviews", same 4 featured reviewers (default featured on this page was
  Daniel Okafor: "I have been to a lot of barbers. Marcus is the first one who
  asked how I actually wear my hair before picking up the clippers." — Daniel
  Okafor, Skin fade with Marcus), same 7 pills, same avatar buttons.
- **04 · Booking.** Same booking section as homepage section 11.
- Footer CTA + footer.

## 5. `/contact` — sections in order
- **01 · Hero.** H1: **"Contact"** + **"Come and sit"** + **"in our chair."** Intro:
  **"Send a request, call the studio or just walk in one morning. We are on Wythe
  Ave in Williamsburg."** Button: **"Call (718) 555 0147"** → `tel:+17185550147`.
  Hero photo (1408×868): an empty styling chair facing a backlit arched mirror in
  soft morning light at Scissor.
- **02 · Booking.** Same booking section as homepage section 11 (same copy, fields,
  dropdowns, submit/confirmation). This is the page's only form — there is NO
  separate "contact us" message form; the booking form IS the contact form.
- **Map.** An **OpenStreetMap** embed (tiles from `tile.openstreetmap.org`, zoom 17),
  marker popup: **"Scissor"** / **"214 Wythe Ave, Brooklyn, NY 11249"** with a ×
  close button, and **+ / −** zoom buttons. (Not Google Maps — the "Open in Google
  Maps" link below it goes to Google Maps search for the address.)
- **03 · Visit the studio.** H2: **"Find us in Williamsburg."** Body: **"214 Wythe
  Ave, Brooklyn, NY 11249. Two minutes from Bedford Ave on the L train, with street
  parking and bike racks out front."** Hours block: **"Opening hours"** — Monday:
  **Closed** · Tuesday to Sunday: **9 am to 8 pm** · Walk ins: **"Every morning
  until noon"**. Link: **"Open in Google Maps"** →
  `https://www.google.com/maps/search/?api=1&query=214+Wythe+Ave+Brooklyn+NY+11249`.
- Footer CTA + footer.

## 6. `/privacy` — full copy
- Label: `01` · **"Legal"**. H1: **"Privacy policy"**. Line: **"Last updated October
  2026"**. Intro: **"This policy explains what information Scissor Hair Studio
  collects when you visit our website, book an appointment or contact us, and how we
  use it."**
  - **1. Information we collect** — "When you send a booking request we collect your
    name, phone number, email, preferred date, service and any notes you add. When
    you visit the site we collect basic, anonymous usage data such as pages viewed
    and device type."
  - **2. How we use it** — "We use your details to confirm and manage appointments,
    answer your questions and send reminders. We never sell your information or use
    it for unrelated marketing."
  - **3. Cookies and analytics** — "We use a small number of cookies to keep the site
    working and to understand how visitors use it. You can block cookies in your
    browser settings at any time."
  - **4. Sharing your information** — "We share details only with services that help
    us run the studio, such as our booking and email tools, and only as much as they
    need. We may disclose information if the law requires it."
  - **5. How long we keep it** — "We keep booking details for up to two years after
    your last visit so we can see your service history, then we delete them."
  - **6. Your rights** — "You can ask to see, correct or delete the information we
    hold about you. Email us and we will reply within 30 days."
  - **7. Contact us** — "Questions about this policy? Email hi@scissorhair.com or
    write to Scissor Hair Studio, 214 Wythe Ave, Brooklyn, NY 11249."
- Closing block: H3 **"Questions?"** — "Email the studio and a real person will reply
  within two working days." — button **"Email the studio"** → `mailto:hi@scissorhair.com`.
- Footer CTA + footer. No form on this page.

## 7. `/terms` — full copy
- Label: `01` · **"Legal"**. H1: **"Terms of service"**. Line: **"Last updated October
  2026"**. Intro: **"These terms apply to every booking at Scissor Hair Studio and
  to the use of this website. By booking an appointment you agree to them."**
  - **1. Bookings** — "Booking requests are confirmed by phone or email. Your
    appointment is held once we confirm it."
  - **2. Cancellations and late arrivals** — "Please give us at least 24 hours notice
    to cancel or move an appointment. If you arrive more than 15 minutes late we may
    need to shorten or rebook your service."
  - **3. Prices and payment** — "Prices on this website are starting prices. Your
    stylist confirms the final price at consultation, before any work begins. We
    accept card and cash."
  - **4. Patch tests** — "Colour services need a patch test at least 48 hours before
    your first appointment. It is free and takes five minutes."
  - **5. If you are not happy** — "Tell us within seven days and we will invite you
    back to adjust your cut or colour at no charge."
  - **6. Gift cards** — "Gift cards are valid for 12 months and can be used for any
    service or product. They cannot be exchanged for cash."
  - **7. Website content** — "Photos and text on this website belong to Scissor Hair
    Studio and may not be reused without permission."
  - **8. Changes to these terms** — "We may update these terms from time to time. The
    date at the top of this page shows the latest version."
  - **9. Contact us** — "Questions about these terms? Email hi@scissorhair.com or call
    (718) 555 0147."
- Closing block: same as privacy — H3 **"Questions?"** — "Email the studio and a
  real person will reply within two working days." — **"Email the studio"** →
  `mailto:hi@scissorhair.com`.
- Footer CTA + footer. No form on this page.

## 8. `/404` (HTTP 404)
- Big number: **"404"**. Line: **"Page not found"**. H1: **"This chair"** + **"is
  empty."** Body: **"The page you are looking for has moved or no longer exists. Let
  us get you back to the studio."** Button: **"Back to home"** → `./`.
- Hero photo (1408×868): the Scissor salon after hours, an empty chair with a cape
  draped over it in front of the arched mirrors.
- Nav + footer CTA + footer are present as normal. No form.

## 9. Stylist detail pages — structure (same for all four)
Sections in order: **01 hero/profile header → 02 Profile → 03 Recent work → 04 More
stylists → 05 Booking → footer CTA + footer.**
- **01 · Hero.** Label `Stylists`. H1 = stylist name. Role line under it. One-line
  tagline. Button: **"Book with a stylist"** → `tel:+17185550147`. Hero image:
  the stylist's own portrait, full-bleed 1408×868 (same image as their card
  portrait, larger crop).
- **02 · Profile.** H2: (no heading text captured beyond the section label — the
  block is the bio paragraph + a facts list.) Bio paragraph (per stylist below).
  Facts list: **Role** · **Specialty** · **Experience**. Link: **"Follow on
  Instagram"** → `https://www.instagram.com/`.
- **03 · Recent work.** H2: **"Fresh from their chair."** Three photos (400×500 each)
  per stylist, with alt text describing each look (see image URLs). No captions or
  prices on these photos.
- **04 · More stylists.** H2: **"Meet the rest of the team."** The other three
  stylist cards (397×530 portraits, same titles/specialties), each linking to that
  stylist's page.
- **05 · Booking.** Same booking section as homepage section 11.
- **There is NO "back to stylists" link** on any detail page (verified in the link
  lists — the only way back is the top-nav "Stylists" link). **There is NO services
  list with prices** on detail pages — only Role / Specialty / Experience + bio +
  recent-work photos.
- Per stylist:
  - **Priya Shah** — Role: **Senior stylist** — Specialty: **Long layers and blow
    dries** — Experience: **9 years** — Tagline: **"Shapes long hair for movement
    and teaches every client how to style it at home."** — Bio: **"Priya trained in
    London and spent six years on editorial shoots before joining Scissor. She loves
    long hair with real movement and teaches every client a five minute way to style
    it at home."**
  - **Jonah Kim** — Role: **Barber and stylist** — Specialty: **Textured crops and
    curls** — Experience: **7 years** — Tagline: **"Cuts curls dry and crops with
    scissors, so every texture keeps its natural movement."** — Bio: **"Jonah cuts
    curls dry and crops with scissors, so every texture keeps its natural shape. He
    is the go to for anyone growing out a fade or finding their curl pattern again."**
  - **Ava Laurent** — Role: **Colour director** — Specialty: **Balayage and lived in
    colour** — Experience: **11 years** — Tagline: **"Leads the colour bar and mixes
    every shade by eye, from soft gloss to full change."** — Bio: **"Ava leads the
    colour bar. She mixes every shade by eye, from soft lived in balayage to full
    colour changes, and always tests on a strand first."**
  - **Marcus Reid** — Role: **Senior barber** — Specialty: **Skin fades and beard
    sculpts** — Experience: **12 years** — Tagline: **"Twelve years behind the chair,
    known for razor sharp fades and beards that grow out clean."** — Bio: **"Marcus
    has been behind the chair for twelve years and is known for razor sharp fades and
    beards that grow out clean. Ask him about his hot towel ritual."**

---

## 10. Extra questions

### A. Mobile (390×844, `isMobile: true`)
- **H1 colours on mobile:** ALL white `rgb(247, 245, 240)`, 54 px — same as desktop.
  The H1 is over the photo: the hero image is 391×866 at y−11 (full-bleed behind the
  text, extending past the top of the viewport). The H1 sits at x28 y180, 334×108.
  "great hair." is white on mobile, NOT tan — the tan reading was a clone bug.
- **Pill on mobile:** YES, the pill shows: "01 — Hair studio, Brooklyn" at (71,128),
  131×16 (the "01" is a separate element to its left, as on desktop).
- **Mobile nav:** logo (links `./#hero`) + a hamburger button with
  `aria-label="Open menu"` (no text label, no visible links). Tapping it opens a
  menu panel containing exactly: **About** (`./about`) · **Studio** (`./#studio`) ·
  **Services** (`./services`) · **Stylists** (`./stylists`) · **Contact**
  (`./contact`) · **Book a chair** (`./contact`). (Reviews/FAQ/Privacy/Terms links
  exist in the DOM's hidden menu markup but are NOT in the opened panel's text.)
- **Mobile booking form fields:** SAME as desktop — Name \* / Phone \* / Email \* /
  Preferred date / Service \* ("Choose a service") / Preferred stylist
  ("No preference") / "Anything we should know?" textarea / submit button
  "Please fill in the required fields". Same placeholders, same required flags.
- **Mobile accordion:** vertical list; all five taglines visible at once (see §1.02).
- **Mobile buttons:** same 2 px radius, 50 px tall (Book a chair 168×50, Explore
  services 201×50).

### B. Buttons — corner shape
**Essentially rectangular: `border-radius: 2px`** (measured on desktop and mobile,
primary and outline). NOT pill, NOT 0. The 2 px is barely visible. Toggle squares
(menu/FAQ) are square-ish dark buttons; the Before/After handle is the only truly
round element (`border-radius: 50%`), as are the review avatar photos
(`border-radius: 100px`).

### C. Hero most-booked card — thumbnail + text
- Exact text: label **"Most booked this week"**, title **"Skin fade and beard"**,
  line **"45 min, from $55"**. Whole card links to `./#services`.
- Thumbnail: 96×96 px photo at (120,726), alt **"Client with a fresh skin fade and
  shaped beard"** — a close portrait of a man with a fresh skin fade and a shaped
  beard (the same image as the Before/After tab-1 "after" photo). URL:
  `https://framerusercontent.com/images/wylMQVOmaT6gfD7gGw6c2NuZ7CM.webp?width=2304&height=1856`
  (largest srcset variant).

### D. Why Scissor card photos (each card HAS a photo — see §1.04 for the mapping)
1. Consultation first — stylist checking a client's curls during a consultation in
   the salon.
2. Every hair type, every person — barber cutting textured curls next to a stylist
   blow drying short grey hair.
3. Products we trust — amber bottles, a paddle brush and a comb on a backlit oak shelf.
4. A calm, open studio — client relaxing with a coffee while a stylist works on her
   hair in a calm, open studio.
All four are 608×448, stacked vertically on the right side of their card.

### E. Your Visit step photos (each step HAS a photo — see §1.07)
1. Book — client booking on a phone at the reception desk next to a coffee.
2. Consult — stylist and client agreeing on the look at the mirror.
3. Create — barber cutting a client's hair at a backlit arched mirror.
4. Care — stylist recommending a hair care product to a client at the reception desk.
All four are 286×185, in a row across the top of the step cards.

### F. Reviews — reviewer photos + avatar buttons
- The 4 reviewers' photos are **real portraits (photographs, not initials, not
  illustrations)**, used both as the 56×56 round avatar buttons AND as the large
  483×569 featured portrait (same image file per reviewer):
  - Daniel Okafor — smiling man with a fresh skin fade.
  - Sofia Russo — woman with soft honey balayage waves.
  - Kwame Asante — a man and his young son, both with fresh haircuts.
  - Leah Martin — woman with defined natural curls.
- Avatar buttons: photos (not initials), button 64×64, photo 56×56,
  `border-radius: 100px` (circular), `aria-label` = full name. They select that
  reviewer (verified for Sofia).

### G. Services collapsed state on DESKTOP (exact)
A collapsed category is a **compact heading row only: 1240×156 px** — small number
(`01`) at the left, the category name in large tan type, the 3 tag pills as small
cream pills, and the 56×56 dark toggle square (`+`) at the right edge. **No photo,
no intro/summary text, no prices, no subtotal.** The open category's content
(intro + 502×440 cover photo + service rows + "Book this service") sits BELOW its
header row; the other three categories keep showing only their 156 px header rows.
Measured row heights: every category header is 156 px tall (Cuts y195, Colour y994,
Grooming y1150, Care y1306 in viewport coords with Cuts open). Clicking a header
row (or its toggle button) expands that category and collapses the previous one
(single-open). Clicking works with a real mouse click on the header; a synthetic
`el.click()` on the category name text did NOT toggle it (Framer layers).

### H. Footer — bottom line (exact)
- Bottom line: **"© 2026 Scissor Hair Studio. All rights reserved."** followed by
  links **Privacy** (`./privacy`) and **Terms** (`./terms`).
- There is NO "Made in Framer" text in the footer copy. Framer's floating
  **"Made in Framer"** pill badge (bottom-right of the viewport) is a Framer
  overlay, not site content. The footer's Framer link reads: **"Create a free
  website with Framer, the website builder loved by startups, designers and
  agencies."** → `https://www.framer.com`.
- Footer also carries the line **"Cuts, colour and grooming in Brooklyn"**.

### I. `/services` page vs homepage menu
**Same menu, same layout, same content.** The `/services` page reuses the identical
service-menu component (same H2, intro, 4 categories, 16 services, prices,
durations, cover photos, collapsed rows, default open = Cuts). Its sections in
order: 01 hero ("Every service, / priced fairly.") → 02 Service menu → 03 Add-ons
(6 add-ons, `/services` only) → 04 Your visit → 05 FAQ → 06 Booking → footer CTA +
footer.

### J. `/contact` page — form + studio info
- **Form:** the page's only form is the standard booking form (same as homepage §1.11:
  Name \*/Phone \*/Email \*/Preferred date/Service \*/Preferred stylist/Anything we
  should know?/submit "Please fill in the required fields" → "Thanks, we will call
  you soon"). There is NO separate contact/message form.
- **Studio info shown:** address 214 Wythe Ave, Brooklyn, NY 11249 (also in the map
  popup); hours Tue–Sun 9 am–8 pm, Monday Closed, walk-ins every morning until
  noon; phone (718) 555 0147; email hi@scissorhair.com; "Two minutes from Bedford
  Ave on the L train, with street parking and bike racks out front."; "Open in
  Google Maps" link; OpenStreetMap embed (zoom 17) with +/− zoom and a closable
  marker popup.

### K. Stylist detail pages
- Exact sections/copy per page: see §9 above (01 hero with name/role/tagline/"Book
  with a stylist" → tel; 02 Profile bio + Role/Specialty/Experience + "Follow on
  Instagram" → instagram.com; 03 Recent work — 3 photos, 400×500, no captions or
  prices; 04 More stylists — the other three cards; 05 Booking — the standard form).
- **No back-link label exists** ("Back to stylists" or similar appears nowhere).
- **No services list with prices** on detail pages.
- Booking CTA label is **"Book with a stylist"** and it is a `tel:+17185550147` link.

---

## 11. Original image URLs

URLs only — nothing was downloaded into the repo. All photos are served from
`framerusercontent.com` (no Unsplash images anywhere on the site; the only
non-Framer images are the contact page's OpenStreetMap tiles). Where a `srcset`
exists, the URL below is the **largest srcset variant** (its `width`/`height` query
params state its pixel dimensions). `currentSrc` at a 1440 px viewport usually loads
a smaller `scale-down-to` variant of the same file — use the largest variant below
for the clone's assets. Base pattern: `https://framerusercontent.com/images/<id>.webp?<params>`.

### Logo + footer wordmark
- Nav logo (alt "Scissor", rendered 141×24): `https://framerusercontent.com/images/Lbs1fOGylFeUjTCOXJbuj237LU.png?width=2200&height=374`
- Footer big wordmark (alt empty, natural 1332×226, rendered 1240×211): `https://framerusercontent.com/images/Ct04JZyxPv7ZviFzMl4dl72uZ0.png?width=2200&height=374`

### Hero rotator (3 photos, largest variant 2752×1536)
1. `https://framerusercontent.com/images/6qFMrA7vReWmLSggr88d46kY9U.webp?width=2752&height=1536` — "Barber giving a young man a skin fade in a warm salon with backlit arched mirrors"
2. `https://framerusercontent.com/images/V58R2MYJtWfle5p2mrObdbNRXw.webp?width=2752&height=1536` — "Stylist blow drying a client's long wavy hair in front of a backlit arched mirror"
3. `https://framerusercontent.com/images/0Ypf4KGT6ycdUchfswgnjrOsPo.webp?width=2752&height=1536` — "Open salon floor with a barber trimming a beard and a colourist applying foils"

### Hero most-booked card thumbnail (96×96 rendered; file 2304×1856)
- `https://framerusercontent.com/images/wylMQVOmaT6gfD7gGw6c2NuZ7CM.webp?width=2304&height=1856` — "Client with a fresh skin fade and shaped beard" (also the Before/After tab-1 "after" photo)

### 4 reviewer portraits (largest variant 1856×2304; used both as the 56×56 round avatars and the 483×569 featured portrait)
- Daniel Okafor — `https://framerusercontent.com/images/eQgf4JXyZh8qSDioleZGbKBawTU.webp?width=1856&height=2304` — "Daniel Okafor smiling with a fresh skin fade"
- Sofia Russo — `https://framerusercontent.com/images/9fkUKrBJl6ab3H08ntGRcldEuc.webp?width=1856&height=2304` — "Sofia Russo with soft honey balayage waves"
- Kwame Asante — `https://framerusercontent.com/images/Awwd5BcHJHBFAHiMZXwixJXXA.webp?width=1856&height=2304` — "Kwame Asante and his son with fresh haircuts"
- Leah Martin — `https://framerusercontent.com/images/68glrMu5SF8KivitALGY0RDnQ.webp?width=1856&height=2304` — "Leah Martin with defined natural curls"

### 4 Why Scissor card photos (608×448 rendered)
- 01 Consultation first — `https://framerusercontent.com/images/33WoD3f26gBX3vN4OCYmTjNY1zI.webp?width=2752&height=1536` — "Stylist checking a client's curls during a consultation in the salon"
- 02 Every hair type — `https://framerusercontent.com/images/7Rylf5NFgpPsrOiesP0TGSVbpuc.webp?width=2752&height=1536` — "Barber cutting textured curls next to a stylist blow drying short grey hair"
- 03 Products we trust — `https://framerusercontent.com/images/L0dUyqQpHcw26sfX1GBq0wNUU0.webp?width=2304&height=1856` — "Amber bottles, a paddle brush and a comb on a backlit oak shelf"
- 04 A calm, open studio — `https://framerusercontent.com/images/3C1obMWMtQuuSTCtxoU9XzZUWA.webp?width=2304&height=1856` — "Client relaxing with a coffee while a stylist works on her hair in a calm, open studio"

### 4 Your Visit step photos (286×185 rendered; files 2528×1696)
- Step 01 Book — `https://framerusercontent.com/images/zXU8nAQirlk3q7XPBgdd7HIYk.webp?width=2528&height=1696` — "Client booking on a phone at the reception desk next to a coffee"
- Step 02 Consult — `https://framerusercontent.com/images/RKbg1G5SCRaQH8YmD1E3OuXA14.webp?width=2528&height=1696` — "Stylist and client agreeing on the look at the mirror"
- Step 03 Create — `https://framerusercontent.com/images/ErkWKyy3dKwgeev8cISrk70LLU8.webp?width=2528&height=1696` — "Barber cutting a client's hair at a backlit arched mirror"
- Step 04 Care — `https://framerusercontent.com/images/zPY6MwXuorDAlj5r4KwFPfix3ms.webp?width=2528&height=1696` — "Stylist recommending a hair care product to a client at the reception desk"

### 3 Before/After pairs (6 images, CSS backgrounds, all `?width=2304&height=1856`, frame 781×625)
Listed in the order `getComputedStyle(backgroundImage)` returned them for each tab.
For tab 1 the first URL is the "after" (fresh fade) photo and the second is the
"before" (overgrown) photo — that ordering is inferred from the alt text of the
shared file, not from a labelled before/after attribute. For tabs 2–3 no alt text
exists (CSS backgrounds), so which of the two is before vs after is NOT
established from the HTML — check visually when placing them.
- Tab 1 Skin fade and beard: `https://framerusercontent.com/images/wylMQVOmaT6gfD7gGw6c2NuZ7CM.webp?width=2304&height=1856` (after — same file as the most-booked thumbnail) + `https://framerusercontent.com/images/LhnggSRDmXwuz9wL09487hJgU.webp?width=2304&height=1856` (before — same man, overgrown; no alt text in the HTML)
- Tab 2 Brunette to soft blonde: `https://framerusercontent.com/images/aCDuKb1cw2hLdVD3FC7wr2WdPMc.webp?width=2304&height=1856` + `https://framerusercontent.com/images/noAH72TLMucVuPfYRqahLNrMY.webp?width=2304&height=1856`
- Tab 3 Curl reshape: `https://framerusercontent.com/images/aai83K5Hhb8s4barfyOwtk9TL6w.webp?width=2304&height=1856` + `https://framerusercontent.com/images/fMTiJi2sJdzEkS6zGnH3yLGLg.webp?width=2304&height=1856`

### 14 lookbook images (largest variant 1792×2400; fan layout, centre card 320×439 rendered)
In DOM order:
1. Textured crop with a soft fade — `https://framerusercontent.com/images/mqShyftM6wUuiO8Gypwv6LSnNqk.webp?width=1792&height=2400`
2. Long balayage waves — `https://framerusercontent.com/images/NxYFT5mKijNxvlbhIu7hRI1fY.webp?width=1792&height=2400`
3. Skin fade with a sharp line up — `https://framerusercontent.com/images/Wv8iQ4mnyySrEPDkrFP0EjKI.webp?width=1792&height=2400`
4. Glossy chestnut bob — `https://framerusercontent.com/images/UIXoK8Qi058hAtIAP0klJTiwnA4.webp?width=1792&height=2400`
5. Sculpted beard and taper — `https://framerusercontent.com/images/vehNgM6P2jpVeHe3DzmwFRdvDgE.webp?width=1792&height=2400`
6. Natural curls shaped with a dry cut — `https://framerusercontent.com/images/dEU3e4R8qF31WvvhuQMBr0oiDOU.webp?width=1792&height=2400`
7. Short textured pixie cut — `https://framerusercontent.com/images/e8GASNB2z4X9zAEqZY1ByusOc8.webp?width=1792&height=2400`
8. Classic side part with natural grey — `https://framerusercontent.com/images/x4tIpmSDKOVfKmqfRzTYv8nA.webp?width=1792&height=2400`
9. Sleek silk press on long hair — `https://framerusercontent.com/images/cZu5yvX5rnt22eFUoYnFb8qyc.webp?width=1792&height=2400`
10. Kids cut with a neat side part — `https://framerusercontent.com/images/7xsaYC3BCeOF2IEgkhR3CRyFkg.webp?width=1792&height=2400`
11. Copper colour melt in shoulder length hair — `https://framerusercontent.com/images/JMg9rwgRlQ6lRRqhlLNNGjEfA7Y.webp?width=1792&height=2400`
12. Slick back with a high fade — `https://framerusercontent.com/images/kZ7a98RSt3b9MyYFhjTZZSBI8.webp?width=1792&height=2400`
13. Layered shag with curtain bangs — `https://framerusercontent.com/images/WCszI9R16V2oj27Wi2oiOtpleI.webp?width=1792&height=2400`
14. Loose romantic braids for an event — `https://framerusercontent.com/images/RpxcpO33XfquiJGrn6ShFmfkR8.webp?width=1792&height=2400`

### 4 stylist portraits (largest variant 1792×2400; homepage cards 345×460, `/stylists` row 292×389, detail hero full-bleed 1408×868)
- Priya Shah — `https://framerusercontent.com/images/J1a65UDVyNd0DcDwCEKcNA3Bw8Y.webp?width=1792&height=2400` — "Priya Shah, senior stylist at Scissor"
- Jonah Kim — `https://framerusercontent.com/images/0jTlQ3cZIyrt7N8Jj8cofJUU.webp?width=1792&height=2400` — "Jonah Kim, barber and stylist at Scissor"
- Ava Laurent — `https://framerusercontent.com/images/D1z1kmNYONWPNcDZHXMsEkSwerw.webp?width=1792&height=2400` — "Ava Laurent, colour director at Scissor"
- Marcus Reid — `https://framerusercontent.com/images/nFNWLkWHydVICXsPR31XAtfaRDc.webp?width=1792&height=2400` — "Marcus Reid, senior barber at Scissor"

### About studio photo (the one requested)
- `/about` hero — `https://framerusercontent.com/images/7l4VARrSeo2GvadbJrYJEaZpwI.webp?width=2528&height=1696` — "Clients and stylists sharing the open floor at Scissor in warm afternoon light" (1408×868 rendered)

### Also useful (same pattern — largest variant in the URL)
- Accordion cards, 5 (largest 1792×2400): Skin fade `Xyk1fvbk0SGM0pIRxA5shCNaEEE` · Curls `UGnEaJFDrCNOnovrBQPNskuXZBA` · Balayage `bKYU8vb4On2bE0nYEW8bVK3O0` · Beard `SRIsJWzzakIwUj5mOcwkP11RffI` · Long layers `AeEFEDJCGboGbOqtm0GfjK9k0` — all `https://framerusercontent.com/images/<id>.webp?width=1792&height=2400` (alt texts in §1.02).
- Service-menu cover photos, 4 (502×440 rendered; files 2048×2048): Cuts `https://framerusercontent.com/images/TEftg5TOIaCQUq5AKNrwxyHfpO0.webp?width=2048&height=2048` ("Stylist cutting a man's textured hair with scissors and a comb") · Colour `https://framerusercontent.com/images/1inQQomU11PucTno16DDSVZfifA.webp?width=2048&height=2048` ("Colourist painting balayage onto long hair") · Grooming `https://framerusercontent.com/images/5HWm5BwUc211lW4Yneu9LldYSNg.webp?width=2048&height=2048` ("Barber trimming a man's beard line in a reclined chair") · Care `https://framerusercontent.com/images/85MLEfM8g7C836osRShgeztJ5eM.webp?width=2048&height=2048` ("Stylist massaging a nourishing treatment into a client's scalp at a backwash basin").
- Page hero photos (1408×868 rendered; files 2528×1696): `/services` `https://framerusercontent.com/images/gxo3K7j0zroNKWnfR7xDEcM.webp?width=2528&height=1696` ("Tools for every service laid out on a light oak counter: scissors, clippers, a razor…") · `/stylists` `https://framerusercontent.com/images/CWF4CqZIeUKg0HoRgIpr3LrQ4gE.webp?width=2528&height=1696` ("The Scissor stylists together on the salon floor in front of the arched mirrors") · `/contact` `https://framerusercontent.com/images/azOkrWuibKB7DiRkNnCqPvpYvc.webp?width=2528&height=1696` ("An empty styling chair facing a backlit arched mirror in soft morning light at Scissor") · `/404` `https://framerusercontent.com/images/NqUWToyHts0BsHYNGUhlR6aEYZ4.webp?width=2528&height=1696` ("The Scissor salon after hours, an empty chair with a cape draped over it in front of the arched mirrors").
- About — Nadia portrait (540×674 rendered; file 1856×2304): `https://framerusercontent.com/images/0nAz6vDYi06OOte34a4To6HjeGM.webp?width=1856&height=2304` — "Nadia Clarke, founder of Scissor, at the studio". About "space" photos (files 2048×2048): barber floor `https://framerusercontent.com/images/OAKnaCUpPQEN1CiBIgrJB0YLTeg.webp?width=2048&height=2048` · colour bar `https://framerusercontent.com/images/cW79BDa4qsSNk8g3loH9zJOjsKY.webp?width=2048&height=2048` · wash lounge `https://framerusercontent.com/images/cUZEVlDkpMBRI9WgB1sAarP1gyk.webp?width=2048&height=2048` · product shelf `https://framerusercontent.com/images/aN8A7Z6dV7f4KlQGoIZOMLUHg.webp?width=2048&height=2048` · reception `https://framerusercontent.com/images/d5wwyuEfCBDSYF22yj81MN79qsc.webp?width=2048&height=2048`.
- Stylist detail "Recent work" (3 per stylist, 400×500 rendered; files 1856×2304):
  - Priya: `EqhzDF2itOkKbv4PrvqlVBB7Hac` ("Long dark brown hair cut in soft face framing layers with a smooth blow dry") · `b0jyxOYkOD74tDaFPQIevXgCSpA` ("Shoulder length chestnut blowout with soft curtain bangs") · `oIzHo5BmFrAbmtOE6jlakudaJo` ("Chin length layered men's cut blow dried into a soft flow")
  - Jonah: `EMDX5dS9dLSH3VV88F8xlErehkg` ("Short textured crop with a soft low taper") · `iZkPSSWDU3ABZiWnRAagmeXhwsE` ("Defined curls on top with a clean low taper") · `p92oLmkb0IpGTZfNwy1vpkDyYow` ("Short curly pixie cut with soft defined curls")
  - Ava: `ucRbnSR5XsC9pVQch7v686eTwHo` ("Long wavy hair with a honey and caramel balayage") · `Ku1RwwLnDo8TdXhA04QlKgGk` ("Shoulder length hair in a glossy lived in copper colour") · `ne9iZXPUDrzNzSgbeCRg01J70` ("Swept back men's hair with soft ash brown highlights")
  - Marcus: `URVVzOKNH3YkDD0DLshOwQ32k` ("Mid skin fade with a sculpted short beard") · `KFLG7adWV2yD8y6urzKgZY0ncGI` ("Sculpted high top with a smooth skin fade and crisp line up") · `UcDyc6WbBuRYq5drSBjq6ZKsnYk` ("Tousled pixie cut with a skin faded undercut")
  - All as `https://framerusercontent.com/images/<id>.webp?width=1856&height=2304`.

---

## 12. OPEN QUESTIONS (things that could NOT be read or verified)
1. **Deep-link on load:** loading `https://scissor.framer.website/?open-service=s3` did NOT
   open Grooming in one test (Cuts still open). Unclear whether the param is only
   honoured combined with a `#services` anchor, or only set (not read) by the page.
   Same question for `?open-question=qN` on load (not tested).
2. **Review pills:** what, if anything, clicking a pill does — especially for Priya K.,
   Tom H. and Mina L., who have pills but no long quote/portrait in the 4-reviewer
   rotation. The pills carry no button role in the DOM dumps; they may be
   non-interactive chips.
3. **Before/After tabs 2–3 before-vs-after order:** the two background URLs per tab are
   listed in DOM order, but with no alt text it is not established which file is the
   "before" and which is the "after" (tab 1 is established: first = after/fresh fade).
   Verify visually before placing.
4. **Accordion hover-vs-click on desktop:** hovering a card image expanded it in one
   real-mouse test, but later hovers/clicks on other cards in the same headless
   session did not switch the expanded card (Balayage stayed expanded); a synthetic
   `mouseover` on the card container did switch it. The intended interaction is
   hover-to-expand (and click is kept for touch), but the exact trigger/edge
   behaviour in a real browser was not fully pinned down headlessly.
5. **Ticker speed variance:** timestamped measurement gives ≈34.7 px/s average
   (per-2 s intervals 26–40 px/s); earlier nominal-time runs gave 27–39 px/s. The
   animation is JS-driven (Framer Motion transform), not a CSS animation, so its
   speed may genuinely vary slightly (e.g. with frame rate) rather than being a
   fixed px/s. Loop ≈48 s for the 1,671 px set is the derived figure.
6. **Hero button text colour:** computed style on the anchor buttons returned the
   browser default link blue `rgb(0, 0, 238)`; the visible text renders dark on the
   cream button. The exact text colour token was not conclusively measured — check
   against a screenshot before hard-coding it.
7. **Tan accent hex:** the tan/brown used for category names and H2 second lines was
   observed in screenshots but never numerically sampled. Sample it from a screenshot
   before building the palette.
8. **`/about` "The space" section number:** the label-chip number for that block was
   not captured (sections 01–03 are numbered; the space block's number is unrecorded
   in the dumps — likely 04, with "Meet the stylists" unnumbered or 05 — verify).
9. **Stylist detail "02 Profile" heading:** the profile block's own heading text (if
   any) was not isolated in the dumps — the block is the bio + Role/Specialty/
   Experience list; confirm whether it carries a visible heading in the build.
10. **Review pills strip interactivity:** the strip is 2,251 px wide in a 1,440 px
    viewport and rests offset by ~−34 px; whether it is draggable/scrollable by the
    user (vs simply overflowing) was not tested.
11. **Booking form behaviour after success:** after "Thanks, we will call you soon"
    appears, what happens next (does the form reset? is there a follow-up state?) was
    not observed — the probe ended at the confirmation text. Also note two test
    submissions ("Research Test", test@example.com, Skin fade) were sent to the live
    form during this research in order to read that confirmation text.

## Method / provenance
- Full-text + structure dumps: `research-original.mjs` (all 12 URLs, 1440×900).
- Interactive probes: `research-interactive.mjs`, `research-interactive2.mjs`,
  `research-interactive3.mjs`, `research-interactive4.mjs`,
  `research-interactive5.mjs`, `research-mobile.mjs`, `menu-covers.mjs`,
  `ll-tagline.mjs` — all under `~/workspace/tools/shots/` (scripts kept, not in the
  repo). Raw JSON/logs in `/tmp/research-original/` (ephemeral; this file is the
  durable record).
- Prior-round screenshots of the original consulted for visual details:
  `scissor-site/.verify-final/orig-accordion2-1440.png`,
  `orig-beforeafter-1440.png`, `orig-menu-collapsed-1440.png`
  (accordion vertical titles, B/A handle + same-man pair, collapsed menu rows).
- Corrections to earlier (pre-research) claims, now verified against the original:
  H1 is all white (no tan line); there is no "12 stylists / 66 hrs" stat; the
  collapsed menu shows no photo/subtotal; the review pills do NOT auto-scroll;
  the B/A default tab and content agree; the tab-1 before/after pair is the same
  man; "Book this service/look" links are `tel:` links, not form anchors.
