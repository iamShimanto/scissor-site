import Link from "next/link";
import { Eyebrow, Reveal } from "./motion/reveal";

// Legal page layout (measured live from the original 29 Nov 2026, 1920px
// — /privacy and /terms share it): a dark hero panel, FULL-BLEED per Sir's
// call 30 Nov 00:22 (no 16px frame, square corners), bg #1F1C19 — "01 Legal"
// glass pill, H1 80px white, "Last updated October 2026" in tan. Below it
// the body text (max 720px wide) with the
// "Questions?" sidebar card beside it (340×221, bg #E5D9CA, radius 4px,
// outlined "Email the studio" button). The header sits on the dark panel
// at the top, so it stays legible.
export function LegalPage({
  title,
  intro,
  sections,
}: {
  title: string;
  intro: string;
  sections: { heading: string; body: string }[];
}) {
  return (
    <>
      <section className="bg-[#F7F5F0]">
        <div>
          <div className="bg-[#1F1C19] md:h-[416px]">
            <div className="mx-auto max-w-[1240px] px-5 pb-12 pt-[120px] md:px-0 md:pb-0 md:pt-[176px]">
              <Reveal>
                <Eyebrow index="01" label="Legal" dark />
              </Reveal>
              <Reveal delay={0.05}>
                <h1 className="mt-4 text-[48px] font-medium leading-[1.02] tracking-tight text-white md:text-[80px]">
                  {title}
                </h1>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-4 text-[16px] text-[#C9A98A]">Last updated October 2026</p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F7F5F0]">
        <div className="mx-auto grid max-w-[1240px] gap-12 px-5 py-24 md:px-0 md:py-28 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-10">
          <div>
            <Reveal>
              <p className="max-w-[720px] text-lg leading-relaxed text-[#302C28]">{intro}</p>
            </Reveal>
            <div className="mt-12 space-y-10">
              {sections.map((section, i) => (
                <Reveal key={section.heading} delay={i * 0.03}>
                  <div>
                    <h2 className="text-xl font-semibold text-[#1C1917] md:text-2xl">
                      {i + 1}. {section.heading}
                    </h2>
                    <p className="mt-2 max-w-[720px] text-base leading-relaxed text-[#78716C]">
                      {section.body}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <aside>
            <Reveal>
              <div className="flex flex-col rounded-[4px] bg-[#E5D9CA] p-7 lg:h-[221px]">
                <h3 className="text-[30px] font-semibold leading-[1.1] text-[#302C28]">
                  Questions?
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-[#6B635B]">
                  Email the studio and a real person will reply within two working days.
                </p>
                <Link
                  href="mailto:hi@scissorhair.com"
                  className="btn-wipe btn-wipe-outline-dark mt-6 flex h-[50px] w-[196px] items-center justify-center text-[15px] font-semibold lg:mt-auto"
                >
                  Email the studio →
                </Link>
              </div>
            </Reveal>
          </aside>
        </div>
      </section>
    </>
  );
}
