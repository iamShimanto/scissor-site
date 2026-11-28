// ADM-11 · SEO & Appearance — page title, meta description, OG image,
// the three colour swatches, logo/font notes and the Made-in-Framer badge
// toggle, with a live search preview.

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { BlackButton, Card, SampleNote, Toggle, inputClass } from "./ui";
import { patchResource } from "./api";
import type { AdminData } from "@/lib/admin-data";

const SWATCHES = [
  { hex: "#F7F5F0", name: "Cream" },
  { hex: "#2F2A26", name: "Dark" },
  { hex: "#92745B", name: "Tan" },
];

export default function SeoAppearance({ data }: { data: AdminData }) {
  const router = useRouter();
  const { seo } = data;
  const [pageTitle, setPageTitle] = useState(seo.pageTitle);
  const [metaDescription, setMetaDescription] = useState(seo.metaDescription);

  async function save() {
    const ok = await patchResource(
      "seo",
      { pageTitle: pageTitle.trim(), metaDescription },
      "SEO saved",
      "SEO settings updated",
    );
    if (ok) router.refresh();
  }

  async function toggleBadge(show: boolean) {
    const ok = await patchResource("seo", { showFramerBadge: show }, show ? "Made in Framer badge is ON" : "Made in Framer badge is OFF");
    if (ok) router.refresh();
  }

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <Card>
          <h2 className="mb-4 text-[15px] font-semibold">SEO</h2>
          <div className="space-y-3">
            <input className={inputClass} value={pageTitle} onChange={(e) => setPageTitle(e.target.value)} aria-label="Page title" />
            <textarea
              value={metaDescription}
              onChange={(e) => setMetaDescription(e.target.value)}
              rows={3}
              aria-label="Meta description"
              className="w-full resize-none rounded-[12px] border border-[#E7E0D6] bg-white p-3.5 text-[14px] outline-none focus:border-[#92745B]"
            />
          </div>
          <div className="relative mt-4 h-[130px] overflow-hidden rounded-[20px]">
            <Image src={seo.ogImage} alt="OG image — salon interior" fill className="object-cover" sizes="500px" />
          </div>
          <p className="mt-2 text-[12.5px] text-[#78716C]">OG image · /photos/a11-og.jpg</p>
        </Card>

        <Card>
          <h2 className="mb-4 text-[15px] font-semibold">Appearance</h2>
          <div className="flex gap-4">
            {SWATCHES.map((s) => (
              <div key={s.hex} className="text-center">
                <span
                  className="block h-[64px] w-[64px] rounded-[12px] border border-[#E7E0D6]"
                  style={{ backgroundColor: s.hex }}
                />
                <span className="mt-1.5 block text-[12.5px] font-medium">{s.hex}</span>
                <span className="block text-[12.5px] text-[#78716C]">{s.name}</span>
              </div>
            ))}
          </div>
          <p className="mt-4 text-[14px] font-medium">Logo: SCISSOR — wordmark</p>
          <p className="mt-1 text-[14px]">Font: Inter</p>
          <p className="mt-1 text-[14px]">Radius 24–28 · Pill buttons</p>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <Card>
          <h2 className="mb-4 text-[15px] font-semibold">Made in Framer badge</h2>
          <div className="flex items-center gap-3">
            <Toggle on={seo.showFramerBadge} onChange={toggleBadge} label="Made in Framer badge" />
            <span className="text-[13.5px] text-[#78716C]">Badge shows in the footer</span>
          </div>
        </Card>
        <Card>
          <h2 className="mb-4 text-[15px] font-semibold">Search preview</h2>
          <p className="text-[15px] font-semibold text-[#1C1917]">{pageTitle || seo.pageTitle}</p>
          <p className="mt-1 text-[13.5px] text-[#78716C]">{metaDescription || seo.metaDescription}</p>
        </Card>
      </div>

      <div className="flex justify-end">
        <BlackButton onClick={save}>Save changes</BlackButton>
      </div>
      <SampleNote />
    </div>
  );
}
