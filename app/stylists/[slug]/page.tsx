import { Suspense } from "react";
import type { Metadata } from "next";
import { io } from "next/cache";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Nav } from "@/components/public/nav";
import { PageHero } from "@/components/public/page-hero";
import { Stylists } from "@/components/public/stylists";
import { Booking } from "@/components/public/booking";
import { Footer } from "@/components/public/footer";
import { photo } from "@/lib/photos";
import { stylists as stylistsSeed } from "@/lib/data";
import { getSiteData } from "@/lib/site-data";
import { Eyebrow, Reveal } from "@/components/public/motion/reveal";
import { ScrubHeading } from "@/components/public/motion/scrub-heading";

// Stylist detail pages (research §2.07): hero/profile header → Profile
// → Recent work → More stylists → Booking. No back link, no services
// list with prices — the only way back is the top-nav "Stylists" link.
// (No `dynamicParams = false`: it is incompatible with cacheComponents.
// An unknown slug renders the page, finds no stylist and calls
// notFound() — the same 404.)
export function generateStaticParams() {
  return stylistsSeed.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const stylist = stylistsSeed.find((s) => s.slug === slug);
  if (!stylist) return { title: "Stylist | Scissor Hair Studio Brooklyn" };
  return {
    title: `${stylist.name} | Stylist at Scissor Hair Studio`,
    description: `${stylist.tagline} Book an appointment with ${stylist.name} at Scissor, a hair studio in Brooklyn.`,
  };
}

export default function StylistPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <>
      <Nav />
      <Suspense fallback={<PageLoading />}>
        <StylistContent params={params} />
      </Suspense>
    </>
  );
}

async function StylistContent({ params }: { params: Promise<{ slug: string }> }) {
  await io();
  const { slug } = await params;
  const site = getSiteData();
  const stylist = site.stylists.find((s) => s.slug === slug);
  if (!stylist) notFound();
  const others = site.stylists.filter((s) => s.slug !== slug);

  return (
    <>
      <main>
        <PageHero
          pill="Stylists"
          lines={[stylist.name]}
          subline={stylist.role}
          intro={stylist.tagline}
          button={{ label: "Book with a stylist", href: "tel:+17185550147" }}
          photoStem={stylist.photo}
          photoAlt={`${stylist.name} — ${stylist.role} at Scissor`}
        />

        {/* 02 · Profile */}
        <section className="bg-[#F7F5F0]">
          <div className="mx-auto max-w-[1440px] px-5 py-24 md:px-10 md:py-28">
            <Reveal>
              <Eyebrow index="02" label="Profile" />
            </Reveal>
            <div className="mt-6 max-w-[720px]">
              <Reveal delay={0.1}>
                <p className="text-lg leading-relaxed text-[#78716C]">{stylist.bio}</p>
              </Reveal>
              <Reveal delay={0.15}>
                <dl className="mt-8 space-y-4">
                  <div className="flex gap-6">
                    <dt className="w-28 shrink-0 text-sm font-bold uppercase tracking-wide text-[#78716C]">
                      Role
                    </dt>
                    <dd className="text-[16px] font-semibold text-[#1C1917]">{stylist.role}</dd>
                  </div>
                  <div className="flex gap-6">
                    <dt className="w-28 shrink-0 text-sm font-bold uppercase tracking-wide text-[#78716C]">
                      Specialty
                    </dt>
                    <dd className="text-[16px] font-semibold text-[#1C1917]">
                      {stylist.specialty}
                    </dd>
                  </div>
                  <div className="flex gap-6">
                    <dt className="w-28 shrink-0 text-sm font-bold uppercase tracking-wide text-[#78716C]">
                      Experience
                    </dt>
                    <dd className="text-[16px] font-semibold text-[#1C1917]">
                      {stylist.experience}
                    </dd>
                  </div>
                </dl>
              </Reveal>
              <Reveal delay={0.2}>
                <Link
                  href={site.business.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-wipe btn-wipe-outline mt-8 flex h-[50px] w-fit items-center px-7 text-[15px] font-semibold"
                >
                  Follow on Instagram →
                </Link>
              </Reveal>
            </div>
          </div>
        </section>

        {/* 03 · Recent work */}
        <section className="bg-[#F7F5F0]">
          <div className="mx-auto max-w-[1440px] px-5 pb-24 md:px-10 md:pb-28">
            <Reveal>
              <Eyebrow index="03" label="Recent work" />
            </Reveal>
            <ScrubHeading
              lines={["Fresh from", "tan:their chair."]}
              className="mt-6 text-[40px] font-extrabold leading-[1.08] tracking-tight md:text-[56px]"
            />
            <div className="mt-12 grid gap-6 sm:grid-cols-3">
              {stylist.recentWork.map((work, i) => (
                <Reveal key={work.stem} delay={i * 0.08}>
                  <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[24px]">
                    <Image
                      src={photo(work.stem)}
                      alt={work.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
                      className="object-cover"
                    />
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 04 · More stylists */}
        <section className="bg-[#F7F5F0]">
          <div className="mx-auto max-w-[1440px] px-5 pb-24 md:px-10 md:pb-28">
            <Reveal>
              <Eyebrow index="04" label="More stylists" />
            </Reveal>
            <ScrubHeading
              lines={["Meet the rest of", "tan:the team."]}
              className="mt-6 text-[40px] font-extrabold leading-[1.08] tracking-tight md:text-[56px]"
            />
            <Stylists stylists={others} variant="list" cols={3} />
          </div>
        </section>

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
