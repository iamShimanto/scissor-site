import type { MetadataRoute } from "next";

// The original's sitemap (11 URLs — the /404 error page is not in it):
// / · /about · /services · /stylists · /contact · /privacy · /terms +
// the four stylist detail pages.
export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://scissor.byteflyo.shop";
  const urls = [
    "",
    "/about",
    "/services",
    "/stylists",
    "/contact",
    "/privacy",
    "/terms",
    "/stylists/priya-shah",
    "/stylists/jonah-kim",
    "/stylists/ava-laurent",
    "/stylists/marcus-reid",
  ];
  return urls.map((path) => ({
    url: `${base}${path}`,
    lastModified: new Date("2026-11-28"),
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1 : 0.8,
  }));
}
