import { Suspense } from "react";
import type { Metadata } from "next";
import { io } from "next/cache";
import Link from "next/link";
import { Nav } from "@/components/public/nav";
import { PageHero } from "@/components/public/page-hero";
import { Booking } from "@/components/public/booking";
import { Footer } from "@/components/public/footer";
import { getSiteData } from "@/lib/site-data";
import { Eyebrow, Reveal } from "@/components/public/motion/reveal";
import { ScrubHeading } from "@/components/public/motion/scrub-heading";

export const metadata: Metadata = {
  title: "Contact and Book | Scissor Hair Studio Brooklyn",
  description:
    "Book an appointment at Scissor in Williamsburg, Brooklyn. Find our address, opening hours and walk in times, or send a request and we confirm within the hour.",
};

// /contact (research §2.04): hero → Booking (the page's only form —
// the booking form IS the contact form) → OpenStreetMap embed (zoom 17,
// marker on 214 Wythe Ave) → Visit the studio.
export default function ContactPage() {
  return (
    <>
      <Nav />
      <Suspense fallback={<PageLoading />}>
        <ContactContent />
      </Suspense>
    </>
  );
}

async function ContactContent() {
  await io();
  const site = getSiteData();
  const business = site.business;

  return (
    <>
      <main>
        <PageHero
          lines={["Contact", "Come and sit", "in our chair."]}
          intro="Send a request, call the studio or just walk in one morning. We are on Wythe Ave in Williamsburg."
          button={{ label: `Call ${business.phone}`, href: `tel:+1${business.phone.replace(/[^0-9]/g, "")}` }}
          photoStem="pg-contact.webp"
          photoAlt="An empty styling chair facing a backlit arched mirror in soft morning light"
        />

        <Booking business={business} />

        {/* Map — OpenStreetMap embed, zoom 17, marker on the studio
            (214 Wythe Ave, Brooklyn — 40.71818, -73.96208, geocoded). */}
        <section className="bg-[#F7F5F0]">
          <div className="mx-auto max-w-[1440px] px-5 pb-24 md:px-10 md:pb-28">
            <div className="relative h-[600px] w-full overflow-hidden rounded-[28px] border border-[#E7E0D6]">
              <iframe
                title="Map — Scissor, 214 Wythe Ave, Brooklyn, NY 11249"
                src="https://www.openstreetmap.org/export/embed.html?bbox=-73.96708%2C40.71568%2C-73.95708%2C40.72068&layer=mapnik&marker=40.71818%2C-73.96208"
                className="absolute inset-0 h-full w-full border-0"
                loading="lazy"
              />
            </div>
          </div>
        </section>

        {/* 03 · Visit the studio */}
        <section className="bg-[#F7F5F0]">
          <div className="mx-auto max-w-[1440px] px-5 pb-24 md:px-10 md:pb-28">
            <Reveal>
              <Eyebrow index="03" label="Visit the studio" />
            </Reveal>
            <ScrubHeading
              lines={["Find us in", "tan:Williamsburg."]}
              className="mt-6 text-[40px] font-extrabold leading-[1.08] tracking-tight md:text-[56px]"
            />
            <Reveal delay={0.1}>
              <p className="mt-4 max-w-[640px] text-lg leading-relaxed text-[#78716C]">
                {business.address}. Two minutes from Bedford Ave on the L train, with street
                parking and bike racks out front.
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="mt-10 max-w-[560px] rounded-[28px] border border-[#E7E0D6] bg-white p-7 md:p-9">
                <h3 className="text-xl font-bold text-[#1C1917]">Opening hours</h3>
                <dl className="mt-4 space-y-2 text-[15px]">
                  <div className="flex justify-between gap-6">
                    <dt className="text-[#78716C]">Monday</dt>
                    <dd className="font-semibold text-[#1C1917]">Closed</dd>
                  </div>
                  <div className="flex justify-between gap-6">
                    <dt className="text-[#78716C]">Tuesday to Sunday</dt>
                    <dd className="font-semibold text-[#1C1917]">9 am to 8 pm</dd>
                  </div>
                  <div className="flex justify-between gap-6">
                    <dt className="text-[#78716C]">Walk ins</dt>
                    <dd className="font-semibold text-[#1C1917]">{business.walkIns}</dd>
                  </div>
                </dl>
                <Link
                  href={business.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-wipe btn-wipe-dark mt-7 flex h-[50px] w-fit items-center px-7 text-[15px] font-semibold"
                >
                  Open in Google Maps →
                </Link>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer business={business} />
    </>
  );
}

function PageLoading() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-[#F7F5F0]">
      <p className="text-sm font-semibold tracking-[0.22em] text-[#92745B]">SCISSOR ✂</p>
    </div>
  );
}
