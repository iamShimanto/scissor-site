import { Suspense } from "react";
import type { Metadata } from "next";
import { io } from "next/cache";
import { Nav } from "@/components/public/nav";
import { LegalPage } from "@/components/public/legal-page";
import { Footer } from "@/components/public/footer";
import { getSiteData } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Terms of Service | Scissor Hair Studio Brooklyn",
  description:
    "Booking, cancellation, pricing and gift card terms for Scissor Hair Studio in Brooklyn. Read them before your visit, or email us with any questions.",
};

// /terms (research §2.06): 9 sections + the shared Questions? closing.
const SECTIONS = [
  {
    heading: "Bookings",
    body: "Booking requests are confirmed by phone or email. Your appointment is held once we confirm it.",
  },
  {
    heading: "Cancellations and late arrivals",
    body: "Please give us at least 24 hours notice to cancel or move an appointment. If you arrive more than 15 minutes late we may need to shorten or rebook your service.",
  },
  {
    heading: "Prices and payment",
    body: "Prices on this website are starting prices. Your stylist confirms the final price at consultation, before any work begins. We accept card and cash.",
  },
  {
    heading: "Patch tests",
    body: "Colour services need a patch test at least 48 hours before your first appointment. It is free and takes five minutes.",
  },
  {
    heading: "If you are not happy",
    body: "Tell us within seven days and we will invite you back to adjust your cut or colour at no charge.",
  },
  {
    heading: "Gift cards",
    body: "Gift cards are valid for 12 months and can be used for any service or product. They cannot be exchanged for cash.",
  },
  {
    heading: "Website content",
    body: "Photos and text on this website belong to Scissor Hair Studio and may not be reused without permission.",
  },
  {
    heading: "Changes to these terms",
    body: "We may update these terms from time to time. The date at the top of this page shows the latest version.",
  },
  {
    heading: "Contact us",
    body: "Questions about these terms? Email hi@scissorhair.com or call (718) 555 0147.",
  },
];

export default function TermsPage() {
  return (
    <>
      {/* Short 416px dark banner (not a full-viewport hero): the nav must
          go solid at scrollY 330, before the cream body slides under it
          (pass #4 — the default 985px threshold left the white header
          invisible on cream from ~340 to ~985). */}
      <Nav solidAt={{ desktop: 330, mobile: 270 }} />
      <Suspense fallback={<PageLoading />}>
        <TermsContent />
      </Suspense>
    </>
  );
}

async function TermsContent() {
  await io();
  const site = getSiteData();
  return (
    <>
      <main>
        <LegalPage
          title="Terms of service"
          intro="These terms apply to every booking at Scissor Hair Studio and to the use of this website. By booking an appointment you agree to them."
          sections={SECTIONS}
        />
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
