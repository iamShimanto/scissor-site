// ADM-08 · Reviews — rating summary (4.9, 980+, 5★ 92%), the 7 reviews
// with their exact quotes, approve/hide toggles, the Featured star
// (Daniel) and the reply box.

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { BlackButton, Card, SampleNote, Toggle } from "./ui";
import { patchResource } from "./api";
import type { AdminData } from "@/lib/admin-data";

const DISTRIBUTION = [
  { stars: 5, pct: 92 },
  { stars: 4, pct: 6 },
  { stars: 3, pct: 2 },
];

export default function ReviewsList({ data }: { data: AdminData }) {
  const router = useRouter();
  const [reply, setReply] = useState("Thanks Daniel — see you next time!");
  const { reviews, stats } = data;
  const featured = reviews.find((r) => r.featured);

  async function save(next: typeof reviews, message: string) {
    const ok = await patchResource("reviews", { reviews: next }, message);
    if (ok) router.refresh();
  }

  function toggleVisible(id: string, visible: boolean) {
    save(
      reviews.map((r) => (r.id === id ? { ...r, visible } : r)),
      visible ? "Review is now visible" : "Review hidden from the public page",
    );
  }

  function makeFeatured(id: string) {
    // Several reviews can be featured at once — the public switcher cycles
    // the featured ones (the original cycles four). Toggling, not
    // single-select, so featuring a second review never unfeatures the first.
    const target = reviews.find((r) => r.id === id);
    save(
      reviews.map((r) => (r.id === id ? { ...r, featured: !r.featured } : r)),
      target?.featured ? "Review is no longer featured" : "Review is now featured",
    );
  }

  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-5">
      <div className="space-y-5 md:col-span-2">
        <Card>
          <h2 className="mb-3 text-[15px] font-semibold">Rating summary</h2>
          <p className="text-[32px] font-extrabold leading-none">4.9</p>
          <p className="mt-1 text-[13.5px] text-[#78716C]">{stats.reviewCount} Google reviews</p>
          <div className="mt-5 space-y-3">
            {DISTRIBUTION.map((d) => (
              <div key={d.stars} className="flex items-center gap-3 text-[13.5px]">
                <span className="w-[52px] font-medium">{d.stars}★ {d.pct}%</span>
                <span className="h-2.5 flex-1 overflow-hidden rounded-full bg-[#F7F5F0]">
                  <span className="block h-full rounded-full bg-[#92745B]" style={{ width: `${d.pct}%` }} />
                </span>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <h2 className="mb-3 text-[15px] font-semibold">
            Reply to {featured ? featured.name : "Daniel Okafor"}
          </h2>
          <textarea
            value={reply}
            onChange={(e) => setReply(e.target.value)}
            rows={3}
            aria-label="Reply text"
            className="w-full resize-none rounded-[12px] border border-[#E7E0D6] bg-white p-3.5 text-[14px] outline-none focus:border-[#92745B]"
          />
          <div className="mt-3">
            <BlackButton
              onClick={() => {
                if (!reply.trim()) {
                  toast.error("Write a reply first");
                  return;
                }
                toast.success(`Reply sent to ${featured ? featured.name : "Daniel Okafor"}`);
              }}
            >
              Send reply
            </BlackButton>
          </div>
        </Card>
      </div>

      <Card className="md:col-span-3">
        <h2 className="mb-4 text-[15px] font-semibold">Reviews — {reviews.length}</h2>
        <ul className="divide-y divide-[#F7F5F0]">
          {reviews.map((r) => (
            <li key={r.id} className="flex items-center gap-4 py-4 first:pt-0 last:pb-0">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#92745B] text-[15px] font-bold text-white">
                {r.name.charAt(0)}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[14px] font-semibold">{r.name}</span>
                <span className="block truncate text-[13.5px] text-[#78716C]">{r.short}</span>
              </span>
              <span className="text-right">
                <span className="block text-[13px] tracking-wide text-[#92745B]">{"★".repeat(r.stars)}</span>
                <button
                  type="button"
                  onClick={() => makeFeatured(r.id)}
                  className={`mt-0.5 text-[12.5px] font-medium ${r.featured ? "text-[#92745B]" : "text-[#A8A29E]"}`}
                  aria-label={r.featured ? `${r.name} is featured` : `Feature ${r.name}`}
                >
                  {r.featured ? "★ Featured" : "☆ Feature"}
                </button>
              </span>
              <Toggle on={r.visible} onChange={(next) => toggleVisible(r.id, next)} label={`Show ${r.name}'s review`} />
            </li>
          ))}
        </ul>
      </Card>
      <div className="-mt-2 md:col-span-5">
        <SampleNote />
      </div>
    </div>
  );
}
