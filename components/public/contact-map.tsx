// The /contact map (measured live from the original 29 Nov 2026, 1920px):
// an OpenStreetMap Leaflet map — the same tiles as the old iframe embed,
// but a real Leaflet map: square corners, white 30×30 +/- zoom buttons
// top-left, a dark pin marker, and a popup open by default ("Scissor /
// 214 Wythe Ave, Brooklyn, NY 11249" with Leaflet's × close). Leaflet
// 1.9.4 is bundled from npm (no CDN script — the sandbox egress proxy
// intermittently fails unpkg with ERR_TUNNEL_CONNECTION_FAILED, which
// left the map a blank box). The map inits on mount and is torn down on
// unmount. Scroll-wheel zoom stays off so scrolling the page over the
// map still scrolls the page.
//
// This component is loaded with next/dynamic ssr:false from
// app/contact/page.tsx (pass #4): Leaflet's import + L.map() init broke
// production hydration with React error #419 — the only console error on
// the site, /contact only, pre-existing on the live build. (Isolated
// 29 Nov 2026: removing the map cleared it; a stub with no Leaflet
// import/init also cleared it.) The pin styles live in globals.css, not
// an inline <style> tag — an inline <style> in a streamed client
// component was the first suspect, but the error persisted without it,
// so the dynamic import is the fix, not the style move.
"use client";

import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

const LAT = 40.71818;
const LNG = -73.96208;

export function ContactMap() {
  const holder = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);

  useEffect(() => {
    if (!holder.current || mapRef.current) return;
    const map = L.map(holder.current, {
      zoomControl: true,
      scrollWheelZoom: false,
    }).setView([LAT, LNG], 17);
    mapRef.current = map;
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 19,
    }).addTo(map);
    const pin = L.divIcon({
      className: "scissor-pin",
      html: "<span></span>",
      iconSize: [30, 30],
      iconAnchor: [15, 30],
    });
    L.marker([LAT, LNG], { icon: pin })
      .addTo(map)
      .bindPopup("<strong>Scissor</strong><br>214 Wythe Ave, Brooklyn, NY 11249")
      .openPopup();
    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, []);

  return (
    <div className="relative h-[420px] w-full overflow-hidden lg:h-[611px]">
      <div ref={holder} className="absolute inset-0" aria-label="Map — Scissor, 214 Wythe Ave, Brooklyn, NY 11249" />
    </div>
  );
}
