import { Suspense } from "react";
import type { Metadata } from "next";
import { io } from "next/cache";
import { Nav } from "@/components/public/nav";
import { HeroPreload } from "@/components/public/hero-preload";
import { PageHero } from "@/components/public/page-hero";
import { Services } from "@/components/public/services";
import { Visit } from "@/components/public/visit";
import { Faq } from "@/components/public/faq";
import { Booking } from "@/components/public/booking";
import { Footer } from "@/components/public/footer";
import { taka } from "@/lib/money";
import { getSiteData } from "@/lib/site-data";
import { Eyebrow, Reveal } from "@/components/public/motion/reveal";
import { ScrubHeading } from "@/components/public/motion/scrub-heading";

export const metadata: Metadata = {
  title: "Services and Prices | Scissor Hair Studio Brooklyn",
  description:
    "Haircuts, skin fades, colour, balayage, beard grooming and treatments for every head of hair. See Scissor prices, add ons and book your appointment in Brooklyn.",
};

// /services (research §2.02): hero → the same Service menu component
// as the homepage → Add-ons (only on this page) → Your visit → FAQ →
// Booking.
export default function ServicesPage() {
  return (
    <>
      <Nav />
      {/* Hero photo preloads with the static shell (pass #4, first paint) — see hero-preload.tsx. */}
      <HeroPreload stem="pg-services.webp" sizes="100vw" />
      <Suspense fallback={<PageLoading />}>
        <ServicesContent />
      </Suspense>
    </>
  );
}

async function ServicesContent() {
  await io();
  const site = getSiteData();

  return (
    <>
      <main>
        <PageHero
          pill={{ index: "01", label: "Services" }}
          lines={["Every service,", "priced fairly."]}
          intro="One menu for everyone. Prices are set by the service and the time it takes, and your stylist confirms everything at consultation."
          button={{ label: "Book a chair", href: "/contact" }}
          photoStem="pg-services.webp"
          photoAlt="Tools for every service laid out on a light oak counter — scissors, clippers, a razor"
        />

        <Services services={site.services} eyebrowIndex="02" />

        {/* 03 · Add-ons — only on /services. */}
        <section className="bg-[#F7F5F0]">
          <div className="mx-auto max-w-[1240px] px-5 py-24 md:px-0 md:py-28">
            <Reveal>
              <Eyebrow index="03" label="Add-ons" />
            </Reveal>
            <ScrubHeading
              lines={["Make it a", "tan:little extra."]}
              className="mt-6 text-[40px] font-extrabold leading-[1.08] tracking-tight md:text-[56px]"
            />
            <Reveal delay={0.1}>
              <p className="mt-4 max-w-[640px] text-lg leading-relaxed text-[#78716C]">
                Add any of these to a cut or colour. Just mention it when you book or at your
                consultation.
              </p>
            </Reveal>
            <div className="mt-12">
              <ul className="divide-y divide-[#E7E0D6] border-y border-[#E7E0D6]">
                {site.addOns.map((addOn) => (
                  <li key={addOn.name} className="flex items-start justify-between gap-6 py-5">
                    <div>
                      <p className="text-[17px] font-semibold text-[#1C1917]">{addOn.name}</p>
                      {addOn.description && (
                        <p className="mt-1 max-w-[420px] text-[14px] leading-relaxed text-[#78716C]">
                          {addOn.description}
                        </p>
                      )}
                    </div>
                    <div className="shrink-0 text-right">
                      <p className="text-[17px] font-bold text-[#1C1917]">+{taka(addOn.price)}</p>
                      <p className="mt-0.5 text-[13px] text-[#78716C]">{addOn.duration}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <Visit visitCards={site.visitCards} eyebrowIndex="04" />
        <Faq business={site.business} faqs={site.faqs} eyebrowIndex="05" />
        <Booking business={site.business} eyebrowIndex="06" />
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
