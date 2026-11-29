// Client-only wrapper for the /contact Leaflet map.
//
// The map itself (contact-map.tsx) is loaded with ssr:false: Leaflet's
// import + L.map() init broke production hydration with React error #419
// (the only console error on the site, /contact only — isolated 29 Nov
// 2026, pass #4). With ssr:false the server never renders Leaflet DOM,
// so there is nothing for hydration to mismatch against; the map mounts
// fresh on the client exactly as before.
//
// The loading placeholder keeps the map's exact box (h-[420px], lg:
// h-[611px]) so the text column beside it does not jump when the map
// mounts. This file must stay a client component — ssr:false dynamic
// imports are not allowed in Server Components, and the contact page
// renders its content from an async Server Component.
"use client";

import dynamic from "next/dynamic";

const ContactMap = dynamic(
  () => import("./contact-map").then((m) => m.ContactMap),
  {
    ssr: false,
    loading: () => (
      <div
        className="relative h-[420px] w-full overflow-hidden bg-[#E5D9CA] lg:h-[611px]"
        aria-label="Map loading"
      />
    ),
  },
);

export function ContactMapLazy() {
  return <ContactMap />;
}
