// ADM-13 · Media Library — 12 files with real photos, names and sizes,
// category filters and an upload dropzone. Picking files in the dropzone
// records them in the library (demo upload — the file bytes themselves
// are not stored on the server yet).

"use client";

import { useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import toast from "react-hot-toast";
import { Card, SampleNote } from "./ui";
import { addResource, deleteResource } from "./api";
import type { AdminData } from "@/lib/admin-data";

const FILTERS = ["All", "Hero", "Lookbook", "Stylists"] as const;

export default function MediaLibrary({ data }: { data: AdminData }) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const { media } = data;

  const shown = useMemo(
    () => (filter === "All" ? media : media.filter((m) => m.category === filter)),
    [media, filter],
  );

  async function handleFiles(files: FileList | null) {
    if (!files || files.length === 0) return;
    for (const file of Array.from(files)) {
      if (!/\.(jpe?g|png|webp)$/i.test(file.name)) {
        toast.error(`${file.name} — JPG / PNG only`);
        continue;
      }
      const ok = await addResource(
        "media",
        {
          file: file.name,
          sizeKb: Math.max(1, Math.round(file.size / 1024)),
          category: "Lookbook",
          photo: "/photos/a13-01.jpg",
        },
        `${file.name} added to the library`,
        `Media uploaded — ${file.name}`,
      );
      if (!ok) break;
    }
    router.refresh();
  }

  async function remove(id: string, file: string) {
    if (!window.confirm(`Delete ${file} from the library?`)) return;
    const ok = await deleteResource("media", id, `${file} deleted`);
    if (ok) router.refresh();
  }

  return (
    <div className="space-y-5">
      <div className="flex gap-2">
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

      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          handleFiles(e.dataTransfer.files);
        }}
        className="w-full rounded-[14px] border border-[#E7E0D6] bg-white px-5 py-8 text-left text-[14px] text-[#78716C] hover:border-[#92745B]"
      >
        Drop photos here to upload — JPG / PNG
        <span className="block text-[12.5px] text-[#A8A29E]">or click to choose files</span>
      </button>
      <input
        ref={inputRef}
        type="file"
        accept=".jpg,.jpeg,.png,.webp"
        multiple
        className="hidden"
        onChange={(e) => handleFiles(e.target.files)}
      />

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-5">
        {shown.map((m) => (
          <Card key={m.id} className="p-3">
            <div className="relative h-[150px] overflow-hidden rounded-[16px]">
              <Image src={m.photo} alt={m.file} fill className="object-cover" sizes="300px" />
            </div>
            <div className="mt-2 flex items-start justify-between gap-2 px-1">
              <div>
                <p className="text-[13.5px] font-semibold">{m.file}</p>
                <p className="text-[12.5px] text-[#78716C]">{m.sizeKb} KB · {m.category}</p>
              </div>
              <button type="button" onClick={() => remove(m.id, m.file)} aria-label={`Delete ${m.file}`} className="text-[12.5px] font-medium text-[#B91C1C]">
                Delete
              </button>
            </div>
          </Card>
        ))}
      </div>

      <p className="text-[13px] text-[#78716C]">
        Storage: {media.length} files · sample sizes shown — real sizes come from upload.
      </p>
      <SampleNote />
    </div>
  );
}
