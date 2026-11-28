"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { business, mostBooked, serviceMarquee } from "@/lib/data";
import { heroPhotos, heroRotation, photo } from "@/lib/photos";
import { Marquee } from "./motion/marquee";

// Hero (PUB-02 · ANIMATION-TIMINGS.md §1–2, §4a, §11):
// 3-photo crossfade, 7s hold per photo, order 1→3→2→1, fade 1.0–1.5s,
// slow zoom-in during the hold. H1 reveals word by word on load:
// 0.1s stagger, 0.7s per word, blur 8px → 0. Service ticker below:
// 37s loop, no hover pause — measured 40 px/s on the original (one set
// ≈1491px: 7 items × ≈213px), so the items carry wide side padding.
//
// Layout follows the boards: desktop is a full-bleed photo behind the
// transparent nav with white type on a dark scrim (PUB-02 defect #1 —
// taupe on a bright photo was unreadable, so the scrim stays); mobile
// is the MOB-01 stack — cream top, 44px ink H1, photo below the buttons.
const HOLD_MS = 7000;

const heroWords: { text: string; tan?: boolean }[] = [
  { text: "The" },
  { text: "art" },
  { text: "of" },
  { text: "great", tan: true },
  { text: "hair.", tan: true },
];

export function Hero() {
  const [step, setStep] = useState(0);
  const current = heroRotation[step % heroRotation.length];

  useEffect(() => {
    const timer = setInterval(() => setStep((s) => s + 1), HOLD_MS);
    return () => clearInterval(timer);
  }, []);

  const dots = (
    <div className="flex items-center gap-3">
      {heroPhotos.map((_, i) => (
        <button
          key={i}
          type="button"
          aria-label={`Show hero photo ${i + 1}`}
          onClick={() => setStep(heroRotation.indexOf(i))}
          className={`h-3 w-3 rounded-full transition-colors ${
            current === i ? "bg-[#92745B]" : "bg-[#D8CFC2]"
          }`}
        />
      ))}
      <span className="ml-1 text-sm font-medium text-[#78716C]">{current + 1} / 3</span>
    </div>
  );

  return (
    <section id="top" className="bg-[#F7F5F0]">
      {/* ——— Mobile (MOB-01) ——— */}
      <div className="px-5 pb-8 pt-24 md:hidden">
        <p className="text-xs font-bold uppercase tracking-wide text-[#92745B]">
          Hair Studio · Brooklyn
        </p>
        <h1 className="mt-3 text-[44px] font-extrabold leading-[1.05] tracking-tight text-[#1C1917]">
          <span className="block">
            {heroWords.slice(0, 3).map((w, i) => (
              <HeroWord key={w.text} word={w.text} index={i} dark />
            ))}
          </span>
          <span className="block">
            {heroWords.slice(3).map((w, i) => (
              <HeroWord key={w.text} word={w.text} index={i + 3} tan dark />
            ))}
          </span>
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#78716C]">
          Cuts, colour and grooming for every head of hair. Tailored to your texture.
        </p>
        <div className="mt-6 flex flex-col items-start gap-4">
          <Link
            href="#booking"
            className="btn-wipe btn-wipe-dark flex h-11 items-center rounded-full px-6 text-[15px] font-semibold"
          >
            Book a chair →
          </Link>
          <Link href="#services" className="text-[15px] font-semibold text-[#1C1917]">
            Explore services →
          </Link>
        </div>
        <div className="relative mt-6 aspect-[16/10] overflow-hidden rounded-[24px] bg-[#2F2A26]">
          <Crossfade current={current} />
        </div>
        <div className="mt-5 rounded-[24px] bg-white p-5 shadow-sm">
          <p className="text-xs font-bold uppercase tracking-wide text-[#92745B]">
            Most booked this week
          </p>
          <p className="mt-2 text-base font-semibold text-[#1C1917]">Skin fade and beard</p>
          <p className="mt-1 text-sm text-[#78716C]">45 min · from $55</p>
          <Link
            href="#booking"
            className="btn-wipe btn-wipe-dark mt-4 flex h-11 w-fit items-center rounded-full px-6 text-[15px] font-semibold"
          >
            Book this service
          </Link>
        </div>
        <div className="mt-6">{dots}</div>
      </div>

      {/* ——— Desktop (PUB-02) ——— */}
      <div className="relative hidden overflow-hidden bg-[#2F2A26] md:block md:min-h-[1000px]">
        <div className="absolute inset-0">
          <Crossfade current={current} zoom />
          <div className="absolute inset-0 bg-[#2F2A26]/45" />
          <div className="absolute inset-x-0 top-0 h-32 bg-[#2F2A26]/50" />
        </div>

        <div className="relative mx-auto max-w-[1440px] px-10 pb-16 pt-40">
          <div className="max-w-[1100px]">
            <h1 className="text-[100px] font-extrabold leading-[1.05] tracking-tight text-white">
              <span className="block">
                {heroWords.slice(0, 3).map((w, i) => (
                  <HeroWord key={w.text} word={w.text} index={i} />
                ))}
              </span>
              <span className="block">
                {heroWords.slice(3).map((w, i) => (
                  <HeroWord key={w.text} word={w.text} index={i + 3} tan />
                ))}
              </span>
            </h1>
            <p className="mt-6 max-w-[640px] text-lg leading-relaxed text-white">
              {business.heroSubhead}
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link
                href="#booking"
                className="btn-wipe btn-wipe-dark flex h-11 items-center rounded-full px-6 text-[15px] font-semibold"
              >
                Book a chair →
              </Link>
              <Link
                href="#services"
                className="btn-wipe btn-wipe-outline flex h-11 items-center rounded-full px-6 text-[15px] font-semibold"
              >
                Explore services
              </Link>
            </div>
          </div>

          <div className="mt-24 max-w-[560px] rounded-[24px] bg-white p-6 shadow-lg">
            <p className="text-xs font-bold uppercase tracking-wide text-[#92745B]">
              Most booked this week
            </p>
            <p className="mt-2 text-lg font-semibold text-[#1C1917]">{mostBooked.line}</p>
            <p className="mt-1 text-sm text-[#78716C]">Walk-ins welcome Tue–Sun</p>
          </div>

          <div className="mt-10 flex items-center gap-3">
            {heroPhotos.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Show hero photo ${i + 1}`}
                onClick={() => setStep(heroRotation.indexOf(i))}
                className={`h-3 w-3 rounded-full transition-colors ${
                  current === i ? "bg-[#92745B]" : "bg-white/50"
                }`}
              />
            ))}
            <span className="ml-1 text-sm font-medium text-white/80">{current + 1} / 3</span>
          </div>
        </div>
      </div>

      {/* Service chips (PUB-02) + stats */}
      <div className="mx-auto hidden max-w-[1440px] px-10 pt-6 md:block">
        <div className="flex flex-wrap gap-2.5">
          {serviceMarquee.map((item) => (
            <span
              key={item}
              className="rounded-full border border-[#E7E0D6] bg-white px-4 py-2 text-sm font-medium text-[#78716C]"
            >
              {item}
            </span>
          ))}
        </div>
        <div className="grid grid-cols-3 gap-6 py-14">
          <div>
            <p className="text-4xl font-extrabold text-[#1C1917]">12</p>
            <p className="mt-1 text-sm text-[#78716C]">stylists on the floor</p>
          </div>
          <div>
            <p className="text-4xl font-extrabold text-[#1C1917]">4.9</p>
            <p className="mt-1 text-sm text-[#78716C]">980+ Google reviews</p>
          </div>
          <div>
            <p className="text-4xl font-extrabold text-[#1C1917]">66 hrs</p>
            <p className="mt-1 text-sm text-[#78716C]">open every week, Tue–Sun</p>
          </div>
        </div>
      </div>

      <Marquee duration={37} className="bg-[#2F2A26] py-4">
        {serviceMarquee.map((item) => (
          <span key={item} className="flex items-center whitespace-nowrap text-[15px] font-medium text-[#F7F5F0]">
            <span className="px-15">{item}</span>
            <span className="text-[#92745B]">·</span>
          </span>
        ))}
      </Marquee>
    </section>
  );
}

function Crossfade({ current, zoom = false }: { current: number; zoom?: boolean }) {
  return (
    <AnimatePresence>
      <motion.div
        key={current}
        className="absolute inset-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 1.25, ease: "easeOut" }}
      >
        <motion.div
          className="h-full w-full"
          initial={zoom ? { scale: 1 } : undefined}
          animate={zoom ? { scale: 1.08 } : undefined}
          transition={{ duration: 7.5, ease: "easeOut" }}
        >
          <Image
            src={photo(heroPhotos[current].stem)}
            alt={heroPhotos[current].alt}
            fill
            priority={current === 0}
            sizes="100vw"
            className="object-cover"
          />
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

function HeroWord({
  word,
  index,
  tan = false,
  dark = false,
}: {
  word: string;
  index: number;
  tan?: boolean;
  dark?: boolean;
}) {
  return (
    <motion.span
      className={`mr-[0.28em] inline-block ${
        tan ? (dark ? "text-[#92745B]" : "text-[#C1B3A6]") : dark ? "text-[#1C1917]" : ""
      }`}
      initial={{ opacity: 0, y: 16, filter: "blur(8px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      transition={{ duration: 0.7, delay: index * 0.1, ease: "easeOut" }}
    >
      {word}
    </motion.span>
  );
}
