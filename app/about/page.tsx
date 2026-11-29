import { Suspense } from "react";
import type { Metadata } from "next";
import { io } from "next/cache";
import Image from "next/image";
import { Nav } from "@/components/public/nav";
import { HeroPreload } from "@/components/public/hero-preload";
import { PageHero } from "@/components/public/page-hero";
import { Stylists } from "@/components/public/stylists";
import { Footer } from "@/components/public/footer";
import { photo } from "@/lib/photos";
import { getSiteData } from "@/lib/site-data";
import { Eyebrow, Reveal } from "@/components/public/motion/reveal";
import { ScrubHeading } from "@/components/public/motion/scrub-heading";

export const metadata: Metadata = {
  title: "About Scissor | Hair Studio in Brooklyn",
  description:
    "Meet Scissor, a Brooklyn hair studio where barbers and colourists share one floor. Read our story, our values and meet the team behind every chair.",
};

// /about (research §2.01): hero → Our story → What we stand for →
// The space → Meet the stylists. The content is the original's copy,
// read from the admin store (aboutPage) like the homepage sections.
export default function AboutPage() {
  return (
    <>
      <Nav />
      {/* Hero photo preloads with the static shell (pass #4, first paint) — see hero-preload.tsx. */}
      <HeroPreload stem="ab-hero.webp" sizes="100vw" />
      <Suspense fallback={<PageLoading />}>
        <AboutContent />
      </Suspense>
    </>
  );
}

async function AboutContent() {
  await io();
  const site = getSiteData();
  const about = site.aboutPage;

  return (
    <>
      <main>
        <PageHero
          pill={{ index: "01", label: "About Scissor" }}
          lines={about.heroTitle}
          intro={about.heroIntro}
          button={{ label: "Book a chair", href: "/contact" }}
          photoStem={about.heroPhoto}
          photoAlt={about.heroPhotoAlt}
        />

        {/* 02 · Our story */}
        <section className="bg-[#F7F5F0]">
          <div className="mx-auto max-w-[1240px] px-5 py-24 md:px-0 md:py-28">
            <Reveal>
              <Eyebrow index="02" label="Our story" />
            </Reveal>
            <div className="mt-6 grid gap-10 lg:grid-cols-2 lg:gap-16">
              <div>
                <ScrubHeading
                  lines={[about.storyHeading]}
                  className="text-[40px] font-extrabold leading-[1.08] tracking-tight md:text-[56px]"
                />
                {about.storyParagraphs.map((paragraph) => (
                  <Reveal key={paragraph.slice(0, 24)} delay={0.1}>
                    <p className="mt-6 max-w-[560px] text-lg leading-relaxed text-[#78716C]">
                      {paragraph}
                    </p>
                  </Reveal>
                ))}
                <Reveal delay={0.15}>
                  <p className="mt-8 text-lg font-bold text-[#1C1917]">{about.founderSignoff}</p>
                </Reveal>
              </div>
              <Reveal delay={0.15}>
                <div className="relative aspect-[540/674] w-full max-w-[540px] overflow-hidden rounded-[28px]">
                  <Image
                    src={photo(about.founderPhoto)}
                    alt={about.founderPhotoAlt}
                    fill
                    sizes="540px"
                    className="object-cover"
                  />
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* 03 · What we stand for */}
        <section className="bg-[#F7F5F0]">
          <div className="mx-auto max-w-[1240px] px-5 py-24 md:px-0 md:py-28">
            <Reveal>
              <Eyebrow index="03" label="What we stand for" />
            </Reveal>
            <ScrubHeading
              lines={[about.promisesHeading]}
              className="mt-6 text-[40px] font-extrabold leading-[1.08] tracking-tight md:text-[56px]"
            />
            <Reveal delay={0.1}>
              <p className="mt-4 max-w-[640px] text-lg leading-relaxed text-[#78716C]">
                {about.promisesIntro}
              </p>
            </Reveal>
            <div className="mt-12 grid gap-6 md:grid-cols-2">
              {about.promises.map((promise, i) => (
                <Reveal key={promise.title} delay={i * 0.05}>
                  <div className="h-full rounded-[28px] border border-[#E7E0D6] bg-white p-7 md:p-9">
                    <p className="text-sm font-bold text-[#92745B]">{promise.n}</p>
                    <h3 className="mt-3 text-xl font-bold text-[#1C1917] md:text-2xl">
                      {promise.title}
                    </h3>
                    <p className="mt-2 text-base leading-relaxed text-[#78716C]">
                      {promise.line}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 05 · The space — measured on the original: the space is 05 and
            Meet the stylists is 04, swapped vs document order. */}
        <section className="bg-[#F7F5F0]">
          <div className="mx-auto max-w-[1240px] px-5 py-24 md:px-0 md:py-28">
            <Reveal>
              <Eyebrow index="05" label="The space" />
            </Reveal>
            <ScrubHeading
              lines={[about.spaceHeading]}
              className="mt-6 text-[40px] font-extrabold leading-[1.08] tracking-tight md:text-[56px]"
            />
            <Reveal delay={0.1}>
              <p className="mt-4 max-w-[640px] text-lg leading-relaxed text-[#78716C]">
                {about.spaceIntro}
              </p>
            </Reveal>
            <div className="mt-12 grid gap-6 md:grid-cols-2">
              <Reveal>
                <figure className="h-full">
                  <div className="relative aspect-[610/576] w-full overflow-hidden rounded-[28px]">
                    <Image
                      src={photo(about.spacePhotos[0].stem)}
                      alt={about.spacePhotos[0].alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 610px"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="mt-3 text-[15px] font-semibold text-[#1C1917]">
                    (A) {about.spacePhotos[0].label}
                  </figcaption>
                </figure>
              </Reveal>
              <div className="grid grid-cols-2 gap-6">
                {about.spacePhotos.slice(1).map((space, i) => (
                  <Reveal key={space.label} delay={i * 0.05}>
                    <figure>
                      <div className="relative aspect-[295/256] w-full overflow-hidden rounded-[24px]">
                        <Image
                          src={photo(space.stem)}
                          alt={space.alt}
                          fill
                          sizes="(max-width: 768px) 50vw, 295px"
                          className="object-cover"
                        />
                      </div>
                      <figcaption className="mt-3 text-[15px] font-semibold text-[#1C1917]">
                        ({["B", "C", "D", "E"][i]}) {space.label}
                      </figcaption>
                    </figure>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        <Stylists stylists={site.stylists} eyebrowIndex="04" />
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
