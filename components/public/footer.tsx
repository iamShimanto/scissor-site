import Link from "next/link";
import { business } from "@/lib/data";
import { navLinks } from "@/lib/photos";

// Footer (PUB-12): "Ready for your next cut?" CTA + Explore / Visit /
// Contact columns. The placeholder phone is kept verbatim, with the
// "placeholder — replace with real number" flag chip (ADM-09 style).
export function Footer() {
  return (
    <footer className="bg-[#2F2A26]">
      <div className="mx-auto max-w-[1440px] px-5 py-16 md:px-10 md:py-20">
        <h2 className="text-[36px] font-extrabold leading-tight tracking-tight text-[#F7F5F0] md:text-[56px]">
          Ready for your next cut?
        </h2>
        <Link
          href="#booking"
          className="btn-wipe btn-wipe-light mt-7 flex h-12 w-fit items-center rounded-full px-7 text-[15px] font-semibold"
        >
          Book a chair →
        </Link>

        <div className="mt-14 grid gap-10 border-t border-white/10 pt-10 md:grid-cols-3">
          <div>
            <p className="text-sm font-bold uppercase tracking-wide text-[#92745B]">Explore</p>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-[15px] text-[#C1B3A6] hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="#booking" className="text-[15px] text-[#C1B3A6] hover:text-white">
                  Booking
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="text-sm font-bold uppercase tracking-wide text-[#92745B]">Visit</p>
            <p className="mt-4 text-[15px] leading-relaxed text-[#C1B3A6]">
              {business.address}
              <br />
              {business.hoursShort}
            </p>
          </div>
          <div>
            <p className="text-sm font-bold uppercase tracking-wide text-[#92745B]">Contact</p>
            <p className="mt-4 text-[15px] text-[#C1B3A6]">
              <a href={`tel:${business.phone.replace(/[^0-9]/g, "")}`} className="hover:text-white">
                {business.phone}
              </a>
              <br />
              <a href={`mailto:${business.email}`} className="hover:text-white">
                {business.email}
              </a>
              <br />
              Instagram
            </p>
            <p className="mt-4 inline-block rounded-full bg-[#FEF3C7] px-3 py-1.5 text-xs font-semibold text-[#92400E]">
              {business.phoneNote}
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-white/10 pt-6 text-sm text-[#8A7D72] md:flex-row md:items-center md:justify-between">
          <p>© 2026 Scissor Hair Studio</p>
          <p>Privacy · Terms · Made in Framer</p>
        </div>
      </div>
    </footer>
  );
}
