// ADM-09 · Content Control — hero, about, why (4), visit (4), FAQ (6)
// and footer contact, all editable and saved to the store. The phone is
// the live site's placeholder (718) 555 0147, kept verbatim with the
// warning chip — never silently "fixed".

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import toast from "react-hot-toast";
import { BlackButton, Card, OutlineButton, SampleNote, inputClass } from "./ui";
import { patchResource } from "./api";
import type { AdminData } from "@/lib/admin-data";

export default function ContentEditor({ data }: { data: AdminData }) {
  const router = useRouter();
  const { content } = data;
  const [heroHeadline, setHeroHeadline] = useState(content.heroHeadline);
  const [heroSubhead, setHeroSubhead] = useState(content.heroSubhead);
  const [aboutText, setAboutText] = useState(content.aboutText);
  const [whyCards, setWhyCards] = useState(content.whyCards);
  const [visitCards, setVisitCards] = useState(content.visitCards);
  const [faqs, setFaqs] = useState(content.faqs);
  const [address, setAddress] = useState(content.address);
  const [phone, setPhone] = useState(content.phone);
  const [email, setEmail] = useState(content.email);
  const [hours, setHours] = useState(content.hours);

  async function save() {
    if (!heroHeadline.trim()) {
      toast.error("The hero headline cannot be empty");
      return;
    }
    const ok = await patchResource(
      "content",
      { heroHeadline: heroHeadline.trim(), heroSubhead, aboutText, whyCards, visitCards, faqs, address, phone, email, hours },
      "Content saved — the public site now shows the new copy",
      "Site content updated",
    );
    if (ok) router.refresh();
  }

  // Card titles are edited by prompt (same as the old string lists);
  // the card's line, pills and photo are design data, edited in code.
  function editCardTitle<T extends { title: string }>(
    cards: T[],
    setCards: (next: T[]) => void,
    index: number,
    label: string,
  ) {
    const current = cards[index].title;
    const next = window.prompt(label, current);
    if (next === null) return;
    if (!next.trim()) {
      toast.error("That line cannot be empty");
      return;
    }
    setCards(cards.map((card, i) => (i === index ? { ...card, title: next.trim() } : card)));
  }

  function editFaq(index: number) {
    const faq = faqs[index];
    const question = window.prompt("Question", faq.question);
    if (question === null) return;
    const answer = window.prompt("Answer", faq.answer);
    if (answer === null) return;
    if (!question.trim() || !answer.trim()) {
      toast.error("A FAQ needs both a question and an answer");
      return;
    }
    setFaqs(faqs.map((f, i) => (i === index ? { question: question.trim(), answer: answer.trim() } : f)));
  }

  return (
    <div className="space-y-5">
      <div className="flex justify-end gap-3">
        <OutlineButton onClick={() => toast.success("Preview opens on the public homepage — it reads the same saved copy")}>
          Preview
        </OutlineButton>
        <BlackButton onClick={save}>Save</BlackButton>
      </div>

      <Card>
        <h2 className="mb-4 text-[15px] font-semibold">Hero</h2>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-[1fr_320px]">
          <div className="space-y-3">
            <input className={inputClass} value={heroHeadline} onChange={(e) => setHeroHeadline(e.target.value)} aria-label="Hero headline" />
            <input className={inputClass} value={heroSubhead} onChange={(e) => setHeroSubhead(e.target.value)} aria-label="Hero subhead" />
            <p className="text-[13px] text-[#78716C]">
              The “Most booked” line on the hero is built from the combo in Services &amp; Pricing — change it there.
            </p>
          </div>
          <div className="relative h-[130px] overflow-hidden rounded-[20px]">
            <Image src={content.heroPhoto} alt="Hero photo" fill className="object-cover" sizes="320px" />
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <Card>
          <h2 className="mb-4 text-[15px] font-semibold">About</h2>
          <textarea
            value={aboutText}
            onChange={(e) => setAboutText(e.target.value)}
            rows={4}
            aria-label="About text"
            className="w-full resize-none rounded-[12px] border border-[#E7E0D6] bg-white p-3.5 text-[14px] outline-none focus:border-[#92745B]"
          />
        </Card>
        <Card>
          <h2 className="mb-4 text-[15px] font-semibold">Why Scissor — 4 reasons</h2>
          <ul className="space-y-2.5 text-[14px]">
            {whyCards.map((card, i) => (
              <li key={i} className="flex items-center justify-between gap-3">
                <span>{String(i + 1).padStart(2, "0")} {card.title}</span>
                <button type="button" className="font-medium text-[#92745B]" onClick={() => editCardTitle(whyCards, setWhyCards, i, "Why Scissor reason")}>Edit</button>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <Card>
          <h2 className="mb-4 text-[15px] font-semibold">Your visit — 4 steps</h2>
          <ul className="space-y-2.5 text-[14px]">
            {visitCards.map((card, i) => (
              <li key={i} className="flex items-center justify-between gap-3">
                <span>{String(i + 1).padStart(2, "0")} {card.title}</span>
                <button type="button" className="font-medium text-[#92745B]" onClick={() => editCardTitle(visitCards, setVisitCards, i, "Visit step")}>Edit</button>
              </li>
            ))}
          </ul>
        </Card>
        <Card>
          <h2 className="mb-4 text-[15px] font-semibold">FAQ — 6 questions</h2>
          <ul className="space-y-2.5 text-[14px]">
            {faqs.map((faq, i) => (
              <li key={i} className="flex items-center justify-between gap-3">
                <span>{faq.question}</span>
                <button type="button" className="shrink-0 font-medium text-[#92745B]" onClick={() => editFaq(i)}>Edit</button>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <Card>
        <h2 className="mb-4 text-[15px] font-semibold">Footer contact</h2>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          <input className={inputClass} value={address} onChange={(e) => setAddress(e.target.value)} aria-label="Address" />
          <input className={inputClass} value={phone} onChange={(e) => setPhone(e.target.value)} aria-label="Phone" />
          <input className={inputClass} value={email} onChange={(e) => setEmail(e.target.value)} aria-label="Email" />
          <input className={inputClass} value={hours} onChange={(e) => setHours(e.target.value)} aria-label="Hours" />
        </div>
        <p className="mt-3 text-[14px]">Phone — {phone}</p>
        <p className="mt-3 inline-flex rounded-full bg-[#111111] px-4 py-2 text-[13px] font-medium text-white">
          555 number is a placeholder — replace with real number
        </p>
      </Card>
      <SampleNote />
    </div>
  );
}
