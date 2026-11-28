# Scissor — Hair Salon (local build)

Next.js 16.4.6 + React 19.3.1 + Tailwind 4.3.3 + Framer Motion 14.14.0.
Built from the finished Penpot design ("Scissor — Hair Salon", 31 boards,
80 unique real photos). **Local only — never deployed, never pushed.**

## Run it

```bash
cd ~/workspace/scissor-site
npm install        # once
npm run dev        # http://localhost:3000  (public site)
npm test           # 24 tests (12/12 arithmetic + admin store round-trips)
npm run build      # production build (21 routes)
npm run start      # serves the production build on http://localhost:3000
```

- Public site: `/` — Hero, About, Service Menu, Why, Transformations,
  Stylists, Your Visit, Reviews, Lookbook, FAQ, Booking + Footer.
  Mobile layout at 390px. Animations per
  `~/workspace/scissor-penpot/ANIMATION-TIMINGS.md` (measured from the live
  Framer original).
- Admin: `/admin` — Dashboard, Bookings, Services, Stylists, Customers,
  Transformations, Lookbook, Reviews, Content, Offers, SEO & Appearance,
  Admins & Roles, Media, Notifications, Settings. Sidebar on desktop;
  top bar + bottom tab bar on mobile.
- Health: `/api/health` → `{"ok":true}`.

## Data & persistence

- Canonical salon data (prices, people, copy): `lib/data.ts`
  (public) and `lib/admin-data.ts` (admin seed). Shared figures must change
  in BOTH files until the seeds merge — see the header comments there.
- Admin edits persist to a local JSON file store: `data/admin.json`
  (auto-seeded; delete the file to reseed). Decision, documented in
  `lib/admin-store.ts` and `data/README.md`: demo persistence = local JSON
  file store; swap for PostgreSQL when real multi-user persistence is
  needed. API: `GET/PATCH/POST/DELETE /api/admin/[resource]`,
  `POST /api/admin/restore`.
- Photos: `public/photos/` — the 80 unique real JPEGs from
  `~/workspace/scissor-penpot/images/small/` (mapping in
  `~/workspace/scissor-penpot/images/INVENTORY.md`).

## Design source

- Boards: `~/workspace/scissor-penpot/exports/` (31 PNGs)
- Tokens/copy/arithmetic: `DESIGN-SYSTEM.md`, `FULL-PLAN.md`, `VERIFY.md`
- Fidelity: 20/21 boards compared match after fixes; the one deliberate
  deviation is PUB-02 (full-bleed hero + taupe H1 second line, per the live
  behaviour and the PUB-02 defect #1 scrim reasoning). 10 admin boards were
  not visually compared (all serve HTTP 200, console-clean).

## Known open items

- "See all stylists →" links to `#booking` — no all-stylists page exists
  yet; needs a decision if a dedicated page is wanted.
- At scroll ~650–750px the white most-booked card slides under the
  transparent nav and collides with nav text. The solid threshold (950px)
  is spec-correct, so this is a design call, not a bug.
- `metadataBase` is not set (no live domain exists for this local-only
  site) — set it before any real deploy.
- Live side-by-side motion comparison against
  https://scissor.framer.website/ still needs a browser session; motion
  was verified by timed headless screenshots/DOM instead.
- Do not run two `next build`s on this tree in parallel — they wipe
  `.next` under each other (one transient HTTP 500 seen during the build).
