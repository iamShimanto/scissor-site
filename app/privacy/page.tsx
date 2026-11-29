import { Suspense } from "react";
import type { Metadata } from "next";
import { io } from "next/cache";
import { Nav } from "@/components/public/nav";
import { LegalPage } from "@/components/public/legal-page";
import { Footer } from "@/components/public/footer";
import { getSiteData } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Privacy Policy | Scissor Hair Studio Brooklyn",
  description:
    "How Scissor Hair Studio in Brooklyn collects, uses and protects your details when you book an appointment or visit our website. Read our privacy policy.",
};

// /privacy (research §2.05): 7 sections + the shared Questions? closing.
const SECTIONS = [
  {
    heading: "Information we collect",
    body: "When you send a booking request we collect your name, phone number, email, preferred date, service and any notes you add. When you visit the site we collect basic, anonymous usage data such as pages viewed and device type.",
  },
  {
    heading: "How we use it",
    body: "We use your details to confirm and manage appointments, answer your questions and send reminders. We never sell your information or use it for unrelated marketing.",
  },
  {
    heading: "Cookies and analytics",
    body: "We use a small number of cookies to keep the site working and to understand how visitors use it. You can block cookies in your browser settings at any time.",
  },
  {
    heading: "Sharing your information",
    body: "We share details only with services that help us run the studio, such as our booking and email tools, and only as much as they need. We may disclose information if the law requires it.",
  },
  {
    heading: "How long we keep it",
    body: "We keep booking details for up to two years after your last visit so we can see your service history, then we delete them.",
  },
  {
    heading: "Your rights",
    body: "You can ask to see, correct or delete the information we hold about you. Email us and we will reply within 30 days.",
  },
  {
    heading: "Contact us",
    body: "Questions about this policy? Email hi@scissorhair.com or write to Scissor Hair Studio, 214 Wythe Ave, Brooklyn, NY 11249.",
  },
];

export default function PrivacyPage() {
  return (
    <>
      {/* Short 416px dark banner (not a full-viewport hero): the nav must
          go solid at scrollY 330, before the cream body slides under it
          (pass #4 — the default 985px threshold left the white header
          invisible on cream from ~340 to ~985). */}
      <Nav solidAt={{ desktop: 330, mobile: 270 }} />
      <Suspense fallback={<PageLoading />}>
        <PrivacyContent />
      </Suspense>
    </>
  );
}

async function PrivacyContent() {
  await io();
  const site = getSiteData();
  return (
    <>
      <main>
        <LegalPage
          title="Privacy policy"
          intro="This policy explains what information Scissor Hair Studio collects when you visit our website, book an appointment or contact us, and how we use it."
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
