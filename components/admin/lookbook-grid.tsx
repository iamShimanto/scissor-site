// ADM-07 · Lookbook / Gallery — the 14-image grid with real photos,
// category filters and reorder handles. Order changes persist.

"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { BlackButton, Card, SampleNote } from "./ui";
import { patchResource } from "./api";
import type { AdminData, LookbookItem } from "@/lib/admin-data";

const FILTERS = ["All", "Fades", "Colour", "Beard", "Curls"] as const;

export default function LookbookGrid({ data }: { data: AdminData }) {
  const router = useRouter();
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const { lookbook } = data;

  const shown = useMemo(
    () => (filter === "All" ? lookbook : lookbook.filter((l) => l.category === filter)),
    [lookbook, filter],
  );

  async function move(item: LookbookItem, direction: -1 | 1) {
    const index = lookbook.findIndex((l) => l.id === item.id);
    const target = index + direction;
    if (target < 0 || target >= lookbook.length) return;
    const next = [...lookbook];
    [next[index], next[target]] = [next[target], next[index]];
    const ok = await patchResource("lookbook", { lookbook: next }, `"${item.title}" moved`);
    if (ok) router.refresh();
  }

  async function remove(item: LookbookItem) {
    if (!window.confirm(`Remove "${item.title}" from the lookbook?`)) return;
    const next = lookbook.filter((l) => l.id !== item.id);
    const ok = await patchResource("lookbook", { lookbook: next }, `"${item.title}" removed`);
    if (ok) router.refresh();
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={`h-9 rounded-full border px-4 text-[13.5px] font-medium ${
                filter === f ? "border-[#2F2A26] bg-[#2F2A26] text-white" : "border-[#E7E0D6] bg-white"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
        <BlackButton onClick={() => router.push("/admin/media")}>+ Add photos</BlackButton>
      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-7 md:gap-4">
        {shown.map((item, i) => (
          <Card key={item.id} className="p-2">
            <div className="relative h-[190px] overflow-hidden rounded-[16px]">
              <Image src={item.photo} alt={item.title} fill className="object-cover" sizes="200px" />
              <span className="absolute right-2 top-2 flex h-6 w-6 items-center justify-center rounded-[6px] bg-white/90 text-[13px] text-[#78716C]" title="Drag to reorder">
                ⠿
              </span>
              <span className="absolute bottom-2 left-2 rounded-full bg-black/60 px-2 py-0.5 text-[11px] font-semibold text-white">
                {String(i + 1).padStart(2, "0")}
              </span>
            </div>
            <p className="mt-2 px-1 text-[13px] font-medium">{item.title}</p>
            <p className="px-1 text-[12px] text-[#78716C]">{item.category}</p>
            <div className="mt-2 flex gap-1 px-1 pb-1">
              <button type="button" onClick={() => move(item, -1)} aria-label={`Move ${item.title} earlier`} className="flex h-7 w-7 items-center justify-center rounded-full border border-[#E7E0D6] text-[13px]">←</button>
              <button type="button" onClick={() => move(item, 1)} aria-label={`Move ${item.title} later`} className="flex h-7 w-7 items-center justify-center rounded-full border border-[#E7E0D6] text-[13px]">→</button>
              <button type="button" onClick={() => remove(item)} aria-label={`Remove ${item.title}`} className="ml-auto h-7 rounded-full border border-[#E7E0D6] px-2 text-[12px] font-medium text-[#B91C1C]">Remove</button>
            </div>
          </Card>
        ))}
      </div>

      <p className="text-[13px] text-[#78716C]">
        {lookbook.length} looks — drag / scroll · Fresh from the chair.
      </p>
      <SampleNote />
    </div>
  );
}
