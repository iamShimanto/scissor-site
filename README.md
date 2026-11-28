# Scissor — Hair Salon

Next.js 16.4.6 + React 19.3.1 + Tailwind 4.3.3 + Framer Motion 14.14.0.
Built from the finished Penpot design ("Scissor — Hair Salon", 31 boards,
80 unique real photos). **LIVE at https://scissor.byteflyo.shop**
(Malaysia VPS, PM2 `scissor` :3104) — repo
https://github.com/iamShimanto/scissor-site, branch `main`.
Deploy flow is GitHub push → `git pull` on the VPS → clean build →
`pm2 restart scissor`. Never scp/rsync/tar live code.

## Run it

```bash
cd ~/workspace/scissor-site
npm install        # once
npm run dev        # http://localhost:3000  (public site)
npm test           # 43 tests (arithmetic + admin store + admin auth)
npm run build      # production build (24 routes incl. proxy + login)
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

## Admin sign-in

`/admin` and `/api/admin/*` are gated by a session cookie (Next 16
`proxy.ts` + a check inside the API handlers). Sign in at
`/admin/login` with the studio password; sign out from the sidebar
(or the mobile More sheet).

- `SCISSOR_ADMIN_PASSWORD` — the studio password (single admin).
- `SCISSOR_ADMIN_SECRET` — HMAC secret that signs the session cookie.
- Both live in `/var/www/scissor/.env.local` on the VPS (never in the
  repo — `.env*` is gitignored). If either is unset, login always
  fails: the admin can never be opened by default.
- Session: httpOnly, SameSite=Lax, Secure on HTTPS, 7-day expiry.
  5 bad tries from one IP → 60s lockout (429).
- After changing the env file: `pm2 restart scissor` (the env is read
  at process start).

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
