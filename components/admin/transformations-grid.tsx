// ADM-06 · Transformations — 4 before/after cases with real photos, plus
// the upload panel (before + after, service + stylist selects, publish
// toggle). Publishing a case adds it to the grid and persists it.

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import toast from "react-hot-toast";
import { BlackButton, Card, SampleNote, Toggle, inputClass } from "./ui";
import { addResource, patchResource } from "./api";
import type { AdminData } from "@/lib/admin-data";
import { formatDuration } from "@/lib/admin-data";

export default function TransformationsGrid({ data }: { data: AdminData }) {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [service, setService] = useState("Balayage");
  const [stylist, setStylist] = useState("Priya Shah");
  const [publish, setPublish] = useState(true);
  const { transformations, services, stylists } = data;

  async function publishCase() {
    if (!title.trim()) {
      toast.error("Give the case a title first");
      return;
    }
    const ok = await addResource(
      "transformations",
      {
        title: title.trim(),
        service,
        stylist,
        minutes: 60,
        priceLabel: "from ৳6,900",
        before: "/photos/a06-upload-before.jpg",
        after: "/photos/a06-upload-after.jpg",
        active: publish,
      },
      `"${title.trim()}" published`,
      `Transformation published — ${title.trim()}`,
    );
    if (ok) {
      setTitle("");
      router.refresh();
    }
  }

  async function toggleActive(id: string, active: boolean) {
    const next = transformations.map((t) => (t.id === id ? { ...t, active } : t));
    const ok = await patchResource(
      "transformations",
      { transformations: next },
      active ? "Case is live" : "Case hidden from the public page",
    );
    if (ok) router.refresh();
  }

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {transformations.map((t) => (
          <Card key={t.id}>
            <div className="grid grid-cols-2 gap-3">
              <div className="relative h-[190px] overflow-hidden rounded-[20px]">
                <Image src={t.before} alt={`${t.title} — before`} fill className="object-cover" sizes="300px" />
                <span className="absolute left-2 top-2 rounded-full bg-black/60 px-2 py-0.5 text-[11px] font-semibold text-white">Before</span>
              </div>
              <div className="relative h-[190px] overflow-hidden rounded-[20px]">
                <Image src={t.after} alt={`${t.title} — after`} fill className="object-cover" sizes="300px" />
                <span className="absolute left-2 top-2 rounded-full bg-black/60 px-2 py-0.5 text-[11px] font-semibold text-white">After</span>
              </div>
            </div>
            <div className="mt-4 flex items-start justify-between gap-3">
              <div>
                <h3 className="text-[15.5px] font-semibold">
                  {t.title}
                  {t.active ? " — Active" : ""}
                </h3>
                <p className="mt-1 text-[13.5px] text-[#78716C]">
                  {t.service} · {t.stylist} · {formatDuration(t.minutes)} · {t.priceLabel}
                </p>
              </div>
              <Toggle on={t.active} onChange={(next) => toggleActive(t.id, next)} label={`Show ${t.title}`} />
            </div>
          </Card>
        ))}
      </div>

      <Card>
        <h2 className="mb-4 text-[15px] font-semibold">Add a transformation</h2>
        <div className="flex flex-wrap items-center gap-4">
          <div className="relative h-[90px] w-[140px] overflow-hidden rounded-[16px]">
            <Image src="/photos/a06-upload-before.jpg" alt="Before photo slot" fill className="object-cover" sizes="140px" />
          </div>
          <div className="relative h-[90px] w-[140px] overflow-hidden rounded-[16px]">
            <Image src="/photos/a06-upload-after.jpg" alt="After photo slot" fill className="object-cover" sizes="140px" />
          </div>
          <input
            className={`${inputClass} w-full md:w-[240px]`}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Case title — e.g. From overgrown to sharp"
            aria-label="Case title"
          />
          <select className={`${inputClass} w-full md:w-[200px]`} value={service} onChange={(e) => setService(e.target.value)} aria-label="Service">
            {services.map((s) => (
              <option key={s.id} value={s.name}>{s.name}</option>
            ))}
          </select>
          <select className={`${inputClass} w-full md:w-[180px]`} value={stylist} onChange={(e) => setStylist(e.target.value)} aria-label="Stylist">
            {stylists.map((s) => (
              <option key={s.id} value={s.name}>{s.name}</option>
            ))}
          </select>
          <BlackButton onClick={publishCase}>Publish case</BlackButton>
          <span className="flex items-center gap-2 text-[13.5px] font-medium">
            <Toggle on={publish} onChange={setPublish} label="Publish on save" />
            Publish {publish ? "ON" : "OFF"}
          </span>
        </div>
      </Card>
      <SampleNote />
    </div>
  );
}
