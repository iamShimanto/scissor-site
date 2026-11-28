import Image from "next/image";
import Link from "next/link";
import { navLinks, wordmarkImage } from "@/lib/photos";
import type { SiteBusiness } from "@/lib/site-data";

// Footer (research §0, identical on every page): the CTA band first —
// "Ready for your next cut?" + "Book a chair" → /contact — then the
// intro line, Explore / Visit / Contact columns, the big wordmark image,
// and the bottom line with Privacy / Terms. The phone number is the
// original's own placeholder (718) 555 0147 — kept verbatim, with no QA
// flag on the public site. The Framer credit line links to framer.com;
// there is no "Made in Framer" text in the footer copy (that pill is a
// viewport overlay, not site content).
export function Footer({ business }: { business: SiteBusiness }) {
  return (
    <footer className="bg-[#2F2A26]">
      <div className="mx-auto max-w-[1440px] px-5 py-16 md:px-10 md:py-20">
        <h2 className="text-[36px] font-extrabold leading-tight tracking-tight text-[#F7F5F0] md:text-[56px]">
          Ready for your next cut?
        </h2>
        <Link
          href="/contact"
          className="btn-wipe btn-wipe-light mt-7 flex h-[50px] w-fit items-center px-7 text-[15px] font-semibold"
        >
          Book a chair →
        </Link>
        <p className="mt-8 max-w-[640px] text-lg leading-relaxed text-[#C1B3A6]">
          A hair studio in Brooklyn. Cuts, colour and grooming for every head of hair.
        </p>

        <div className="mt-14 grid gap-10 border-t border-white/10 pt-10 md:grid-cols-3">
          <div>
            <p className="text-sm font-bold uppercase tracking-wide text-[#92745B]">Explore</p>
            <ul className="mt-4 space-y-2.5">
              {navLinks
                .filter((link) => link.label !== "Contact")
                .map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-[15px] text-[#C1B3A6] hover:text-white">
                      {link.label}
                    </Link>
                  </li>
                ))}
              <li>
                <Link href="/#reviews" className="text-[15px] text-[#C1B3A6] hover:text-white">
                  Reviews
                </Link>
              </li>
              <li>
                <Link href="/#faq" className="text-[15px] text-[#C1B3A6] hover:text-white">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-[15px] text-[#C1B3A6] hover:text-white">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="text-sm font-bold uppercase tracking-wide text-[#92745B]">Visit</p>
            <p className="mt-4 text-[15px] leading-relaxed text-[#C1B3A6]">
              <a href={business.mapsUrl} target="_blank" rel="noreferrer" className="hover:text-white">
                {business.address}
              </a>
              <br />
              {business.hours}
            </p>
          </div>
          <div>
            <p className="text-sm font-bold uppercase tracking-wide text-[#92745B]">Contact</p>
            <p className="mt-4 text-[15px] leading-relaxed text-[#C1B3A6]">
              <a href={`tel:+1${business.phone.replace(/[^0-9]/g, "")}`} className="hover:text-white">
                {business.phone}
              </a>
              <br />
              <a href={`mailto:${business.email}`} className="hover:text-white">
                {business.email}
              </a>
              <br />
              <a href={business.instagramUrl} target="_blank" rel="noreferrer" className="hover:text-white">
                Instagram
              </a>
            </p>
          </div>
        </div>

        <div className="mt-12">
          <Image
            src={wordmarkImage.src}
            alt={wordmarkImage.alt}
            width={1240}
            height={211}
            className="h-auto w-full"
          />
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-white/10 pt-6 text-sm text-[#8A7D72] md:flex-row md:items-center md:justify-between">
          <p>© 2026 Scissor Hair Studio. All rights reserved.</p>
          <p>
            <Link href="/privacy" className="hover:text-white">
              Privacy
            </Link>
            {" · "}
            <Link href="/terms" className="hover:text-white">
              Terms
            </Link>
          </p>
        </div>
        <p className="mt-4 text-sm text-[#8A7D72]">Cuts, colour and grooming in Brooklyn</p>
        <p className="mt-2 text-sm text-[#8A7D72]">
          <a href="https://www.framer.com" target="_blank" rel="noreferrer" className="hover:text-white">
            Create a free website with Framer, the website builder loved by startups, designers
            and agencies.
          </a>
        </p>
      </div>
    </footer>
  );
}
