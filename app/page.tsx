import { Suspense } from "react";
import { io } from "next/cache";
import { Nav } from "@/components/public/nav";
import { HeroPreload } from "@/components/public/hero-preload";
import { Hero } from "@/components/public/hero";
import { About } from "@/components/public/about";
import { Services } from "@/components/public/services";
import { Why } from "@/components/public/why";
import { Transformations } from "@/components/public/transformations";
import { Stylists } from "@/components/public/stylists";
import { Visit } from "@/components/public/visit";
import { Reviews } from "@/components/public/reviews";
import { Lookbook } from "@/components/public/lookbook";
import { Faq } from "@/components/public/faq";
import { Booking } from "@/components/public/booking";
import { Footer } from "@/components/public/footer";
import { getSiteData } from "@/lib/site-data";

// Public homepage — one scrolling page, sections in board order
// PUB-02 Hero → PUB-12 Booking + Footer. Every section reads the admin
// store through getSiteData() — an admin edit shows here on the next
// request, no rebuild.
//
// That promise is why the content sits behind `await io()` in a Suspense
// boundary (Next 16, Cache Components): the store is read with a
// synchronous fs call, which would otherwise be captured into the static
// shell at build time and baked into the HTML — an admin price change
// would sit invisible until the next deploy. `io()` suspends the
// prerender, so the read runs at request time instead. The static shell
// is just the nav + loading fallback; the content streams in per request.
// (`export const dynamic = "force-dynamic"` is NOT compatible with
// cacheComponents — the build rejects it.)
export default function Home() {
  return (
    <>
      <Nav />
      {/* Homepage hero (h1-blowdry) preloads with the static shell —
          see hero-preload.tsx. The hero's own next/image preload arrives
          with the streamed chunk; this one starts the fetch ~230ms
          earlier locally, seconds earlier through the proxy. It lives
          here, not in the root layout, so subpages don't download the
          homepage hero image for nothing. */}
      <HeroPreload stem="h1-blowdry.webp" sizes="(max-width: 767px) 100vw, 1888px" />
      <Suspense fallback={<PageLoading />}>
        <HomeContent />
      </Suspense>
    </>
  );
}

async function HomeContent() {
  await io();
  const site = getSiteData();

  return (
    <>
      <main>
        <Hero
          business={site.business}
          mostBooked={site.mostBooked}
          marquee={site.serviceMarquee}
        />
        <About
          business={site.business}
          aboutText={site.aboutText}
          aboutServices={site.aboutServices}
        />
        <Services services={site.services} />
        <Why whyCards={site.whyCards} />
        <Transformations transformations={site.transformations} />
        <Stylists stylists={site.stylists} />
        <Visit visitCards={site.visitCards} />
        <Reviews
          business={site.business}
          reviews={site.reviews}
          reviewPills={site.reviewPills}
        />
        <Lookbook lookbook={site.lookbook} />
        <Faq business={site.business} faqs={site.faqs} />
        <Booking business={site.business} />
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
