import { Suspense } from "react";
import type { Metadata } from "next";
import { io } from "next/cache";
import Image from "next/image";
import Link from "next/link";
import { Nav } from "@/components/public/nav";
import { Footer } from "@/components/public/footer";
import { photo } from "@/lib/photos";
import { getSiteData } from "@/lib/site-data";
import { Reveal } from "@/components/public/motion/reveal";

export const metadata: Metadata = {
  title: "Page Not Found | Scissor Hair Studio Brooklyn",
  description:
    "This page has moved or no longer exists. Head back to the Scissor home page to see our services, meet the stylists or book a chair in Brooklyn.",
};

// /404 (research §2.08, HTTP 404): big "404", "Page not found", H1
// "This chair is empty.", body, "Back to home" → /. Nav + footer CTA +
// footer present as normal. The root not-found.tsx also serves every
// unmatched URL.
export default function NotFound() {
  return (
    <>
      <Nav />
      <Suspense fallback={<PageLoading />}>
        <NotFoundContent />
      </Suspense>
    </>
  );
}

async function NotFoundContent() {
  await io();
  const site = getSiteData();

  return (
    <>
      <main>
        <section className="bg-[#F7F5F0]">
          <div className="p-4">
            <div className="relative min-h-[560px] overflow-hidden rounded-[24px] bg-[#2F2A26] md:min-h-[868px]">
              <div className="absolute inset-0">
                <Image
                  src={photo("pg-404.webp")}
                  alt="The Scissor salon after hours — an empty chair with a cape draped over it in front of the arched mirrors"
                  fill
                  priority
                  sizes="100vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-[#2F2A26]/45" />
                <div className="absolute inset-x-0 top-0 h-32 bg-[#2F2A26]/50" />
              </div>

              <div className="relative mx-auto flex min-h-[560px] max-w-[1240px] flex-col justify-end px-5 pb-14 pt-36 md:min-h-[868px] md:px-5 md:pb-16">
                <Reveal>
                  <p className="text-[72px] font-extrabold leading-none text-[#F7F5F0] md:text-[120px]">
                    404
                  </p>
                  <p className="mt-4 text-lg font-semibold text-white/90">Page not found</p>
                </Reveal>
                <Reveal delay={0.05}>
                  <h1 className="mt-5 text-[54px] font-extrabold leading-[1.05] tracking-tight text-[#F7F5F0] md:text-[112px]">
                    <span className="block">This chair</span>
                    <span className="block">is empty.</span>
                  </h1>
                </Reveal>
                <Reveal delay={0.1}>
                  <p className="mt-6 max-w-[640px] text-base leading-relaxed text-white md:text-lg">
                    The page you are looking for has moved or no longer exists. Let us get you
                    back to the studio.
                  </p>
                </Reveal>
                <Reveal delay={0.15}>
                  <div className="mt-9">
                    <Link
                      href="/"
                      className="btn-wipe btn-wipe-white flex h-[50px] w-fit items-center px-7 text-[15px] font-semibold"
                    >
                      Back to home →
                    </Link>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </section>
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
