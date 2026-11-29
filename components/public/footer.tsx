import Image from "next/image";
import Link from "next/link";
import { logoImage, navLinks, wordmarkImage } from "@/lib/photos";
import type { SiteBusiness } from "@/lib/site-data";

// Footer (measured live from the original 29 Nov 2026, 1920px): bg
// #1F1C19. The CTA band first — "Ready for your" in cream + "next cut?"
// in tan on the LEFT, a white "Book a chair →" button on the RIGHT, same
// row — then a hairline, the brand block + Explore / Visit / Contact
// columns (small sentence-case grey headings), the giant low-contrast
// SCISSOR wordmark, and one bottom row: © left, Privacy + Terms centre,
// tagline right. The phone number is the original's own placeholder
// (718) 555 0147 — kept verbatim. The original spells the hours out
// ("Tue to Sun"); the store keeps the short form ("Tue–Sun").
export function Footer({ business }: { business: SiteBusiness }) {
  const hoursLong = business.hours.replace("Tue–Sun", "Tue to Sun");
  // The original breaks the address after "Brooklyn," (street on line 1,
  // "NY 11249" on line 2) — split on the last comma, don't hardcode it.
  const comma = business.address.lastIndexOf(",");
  const street = comma > -1 ? business.address.slice(0, comma) : business.address;
  const zip = comma > -1 ? business.address.slice(comma + 1).trim() : "";

  return (
    <footer className="bg-[#1F1C19]">
      <div className="mx-auto max-w-[1240px] px-5 py-16 md:px-0 md:py-20">
        <div className="flex flex-col gap-7 md:flex-row md:items-center md:justify-between">
          <h2 className="text-[40px] font-medium leading-[1.02] tracking-tight text-[#F7F5F0] md:text-[64px]">
            Ready for your <span className="text-[#C9A98A]">next cut?</span>
          </h2>
          <Link
            href="/contact"
            className="btn-wipe btn-wipe-light flex h-[50px] w-fit shrink-0 items-center justify-center px-7 text-[15px] font-semibold"
          >
            Book a chair →
          </Link>
        </div>

        <div className="mt-14 grid gap-12 border-t border-white/10 pt-12 md:grid-cols-[1.35fr_1fr_1fr_1fr] md:gap-10">
          <div>
            <Image
              src={logoImage.src}
              alt={logoImage.alt}
              width={141}
              height={24}
              className="h-6 w-auto"
            />
            <p className="mt-5 max-w-[300px] text-[15px] leading-relaxed text-[#C1B3A6]">
              A hair studio in Brooklyn. Cuts, colour and grooming for every head of hair.
            </p>
          </div>
          <div>
            <p className="text-[13px] font-medium text-[#8A7D72]">Explore</p>
            <ul className="mt-5 space-y-6">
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
            <p className="text-[13px] font-medium text-[#8A7D72]">Visit</p>
            <p className="mt-5 text-[15px] leading-relaxed text-[#C1B3A6]">
              <a href={business.mapsUrl} target="_blank" rel="noreferrer" className="hover:text-white">
                {street},
                <br />
                {zip}
              </a>
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-[#C1B3A6]">{hoursLong}</p>
          </div>
          <div>
            <p className="text-[13px] font-medium text-[#8A7D72]">Contact</p>
            <ul className="mt-5 space-y-6">
              <li>
                <a
                  href={`tel:+1${business.phone.replace(/[^0-9]/g, "")}`}
                  className="text-[15px] text-[#C1B3A6] hover:text-white"
                >
                  {business.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${business.email}`} className="text-[15px] text-[#C1B3A6] hover:text-white">
                  {business.email}
                </a>
              </li>
              <li>
                <a
                  href={business.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[15px] text-[#C1B3A6] hover:text-white"
                >
                  Instagram
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14">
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
          <p>Cuts, colour and grooming in Brooklyn</p>
        </div>
      </div>
    </footer>
  );
}
