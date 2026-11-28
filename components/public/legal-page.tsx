import { LegalClosing } from "./legal-closing";
import { Eyebrow, Reveal } from "./motion/reveal";

// Legal page layout (research §2.05/§2.06 — /privacy and /terms share
// it): label "01 · Legal", H1, "Last updated October 2026", intro,
// numbered sections, then the shared "Questions?" closing block. No
// hero photo on the original's legal pages.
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
    <section className="bg-[#F7F5F0]">
      <div className="mx-auto max-w-[880px] px-5 py-24 md:px-10 md:py-28">
        <Reveal>
          <Eyebrow index="01" label="Legal" />
        </Reveal>
        <Reveal delay={0.05}>
          <h1 className="mt-6 text-[48px] font-extrabold leading-[1.05] tracking-tight md:text-[72px]">
            {title}
          </h1>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-4 text-sm font-semibold text-[#78716C]">Last updated October 2026</p>
          <p className="mt-4 text-lg leading-relaxed text-[#78716C]">{intro}</p>
        </Reveal>
        <div className="mt-12 space-y-10">
          {sections.map((section, i) => (
            <Reveal key={section.heading} delay={i * 0.03}>
              <div>
                <h2 className="text-xl font-bold text-[#1C1917] md:text-2xl">
                  {i + 1}. {section.heading}
                </h2>
                <p className="mt-2 text-base leading-relaxed text-[#78716C]">{section.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <LegalClosing />
      </div>
    </section>
  );
}
