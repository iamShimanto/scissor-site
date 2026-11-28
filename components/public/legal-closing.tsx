import Link from "next/link";
import { Reveal } from "./motion/reveal";

// The closing block shared by /privacy and /terms (research §2):
// "Questions?" + "Email the studio and a real person will reply within
// two working days." + "Email the studio" → mailto:.
export function LegalClosing() {
  return (
    <Reveal>
      <div className="mt-16 rounded-[28px] border border-[#E7E0D6] bg-white p-7 md:p-9">
        <h3 className="text-2xl font-bold text-[#1C1917]">Questions?</h3>
        <p className="mt-2 max-w-[560px] text-base leading-relaxed text-[#78716C]">
          Email the studio and a real person will reply within two working days.
        </p>
        <Link
          href="mailto:hi@scissorhair.com"
          className="btn-wipe btn-wipe-dark mt-6 flex h-[50px] w-fit items-center px-7 text-[15px] font-semibold"
        >
          Email the studio →
        </Link>
      </div>
    </Reveal>
  );
}
