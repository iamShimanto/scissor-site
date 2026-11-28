# Admin data — `data/admin.json`

`admin.json` is created automatically from the seed in `lib/admin-data.ts`
the first time the admin loads. It holds every value the admin can edit
(services, stylists, customers, transformations, lookbook, reviews,
content, offers, SEO, admins, media, notifications, settings).

## Persistence decision

**Demo persistence = local JSON file store; swap for PostgreSQL when real
multi-user persistence is needed.**

This is a demo admin: one admin at a time, no auth, no concurrent
writers. A whole-file JSON read/write is atomic enough at this scale and
keeps the admin working with zero infrastructure. When the site needs
real multi-user persistence, replace `getAdminData` / `saveAdminData` in
`lib/admin-store.ts` with Prisma queries against the same `AdminData`
shape — the API routes under `app/api/admin/` and every admin component
stay untouched.

Delete `admin.json` at any time to reseed from the canonical data in
`lib/admin-data.ts` (which mirrors `~/workspace/scissor-penpot/FULL-PLAN.md`).
