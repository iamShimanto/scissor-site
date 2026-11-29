import { Suspense } from "react";
import type { Metadata } from "next";
import { io } from "next/cache";
import { Nav } from "@/components/public/nav";
import { HeroPreload } from "@/components/public/hero-preload";
import { PageHero } from "@/components/public/page-hero";
import { Stylists } from "@/components/public/stylists";
import { Reviews } from "@/components/public/reviews";
import { Booking } from "@/components/public/booking";
import { Footer } from "@/components/public/footer";
import { getSiteData } from "@/lib/site-data";
import { Eyebrow, Reveal } from "@/components/public/motion/reveal";

export const metadata: Metadata = {
  title: "Our Stylists | Scissor Hair Studio Brooklyn",
  description:
    "Meet the barbers and colourists at Scissor in Brooklyn. See each stylist's specialties and recent work, then book the person who fits your hair.",
};

// /stylists (research §2.03): hero → The team (straight row of 4) →
// Client reviews (default featured: Daniel) → Booking.
export default function StylistsPage() {
  return (
    <>
      <Nav />
      {/* Hero photo preloads with the static shell (pass #4, first paint) — see hero-preload.tsx. */}
      <HeroPreload stem="pg-stylists.webp" sizes="100vw" />
      <Suspense fallback={<PageLoading />}>
        <StylistsContent />
      </Suspense>
    </>
  );
}

async function StylistsContent() {
  await io();
  const site = getSiteData();

  return (
    <>
      <main>
        <PageHero
          pill={{ index: "01", label: "Stylists" }}
          lines={["The team behind", "every chair."]}
          intro="Barbers and colourists who train together and share one floor. Choose a stylist to see their work and book."
          button={{ label: "Book a chair", href: "/contact" }}
          photoStem="pg-stylists.webp"
          photoAlt="The Scissor stylists together on the salon floor in front of the arched mirrors"
        />

        {/* 02 · The team */}
        <section className="bg-[#F7F5F0]">
          <div className="mx-auto max-w-[1240px] px-5 py-24 md:px-0 md:py-28">
            <Reveal>
              <Eyebrow index="02" label="The team" />
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-6 text-[40px] font-extrabold leading-[1.08] tracking-tight md:text-[56px]">
                Select a stylist to see their profile and recent work.
              </h2>
            </Reveal>
            <Stylists stylists={site.stylists} variant="list" />
          </div>
        </section>

        <Reviews
          business={site.business}
          reviews={site.reviews}
          reviewPills={site.reviewPills}
          defaultIndex={3}
          eyebrowIndex="03"
        />
        <Booking business={site.business} eyebrowIndex="04" />
      </main>
      <Footer business={site.business} />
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
