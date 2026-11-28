// ADM-03 · Services & Pricing — all 8 priced services, category tabs,
// the Most-booked combo toggle, add / edit / delete. Edits persist to the
// JSON store, so the public service menu reads the same prices.

"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { BlackButton, Card, SampleNote, Toggle, inputClass } from "./ui";
import { addResource, deleteResource, patchResource } from "./api";
import type { AdminData, Service } from "@/lib/admin-data";
import { formatDuration as fmt, money as m } from "@/lib/admin-data";

const CATEGORIES = ["Cuts", "Colour", "Grooming", "Care", "Beard", "Kids"] as const;

type Draft = { name: string; price: string; durationMinutes: string; category: Service["category"] };

const emptyDraft: Draft = { name: "", price: "", durationMinutes: "45", category: "Cuts" };

export default function ServicesTable({ data }: { data: AdminData }) {
  const router = useRouter();
  const [tab, setTab] = useState<(typeof CATEGORIES)[number] | "All">("All");
  const [editing, setEditing] = useState<Service | null>(null);
  const [draft, setDraft] = useState<Draft>(emptyDraft);
  const [showAdd, setShowAdd] = useState(false);
  const { services, mostBooked } = data;

  const shown = useMemo(
    () => (tab === "All" ? services : services.filter((s) => s.category === tab)),
    [services, tab],
  );
  const subtotalByCategory = (category: Service["category"]) =>
    services
      .filter((s) => s.category === category)
      .reduce((n, s) => n + s.price, 0);
  const subtotalLine = (category: Service["category"]) =>
    services
      .filter((s) => s.category === category)
      .map((s) => s.price.toLocaleString("en-US"))
      .join(" + ");
  const total = services.reduce((n, s) => n + s.price, 0);

  function startEdit(service: Service) {
    setEditing(service);
    setDraft({
      name: service.name,
      price: String(service.price),
      durationMinutes: String(service.durationMinutes),
      category: service.category,
    });
    setShowAdd(false);
  }

  async function saveEdit() {
    if (!editing) return;
    const price = Number(draft.price);
    const minutes = Number(draft.durationMinutes);
    if (!draft.name.trim() || !(price > 0) || !(minutes > 0)) {
      toast.error("Give the service a name, a price above ৳0 and a duration");
      return;
    }
    const next = services.map((s) =>
      s.id === editing.id
        ? { ...s, name: draft.name.trim(), price, durationMinutes: minutes, category: draft.category }
        : s,
    );
    const ok = await patchResource("services", { services: next }, `${draft.name.trim()} saved`, `Price updated — ${draft.name.trim()} ৳${price}`);
    if (ok) {
      setEditing(null);
      router.refresh();
    }
  }

  async function saveNew() {
    const price = Number(draft.price);
    const minutes = Number(draft.durationMinutes);
    if (!draft.name.trim() || !(price > 0) || !(minutes > 0)) {
      toast.error("Give the service a name, a price above ৳0 and a duration");
      return;
    }
    const ok = await addResource(
      "services",
      { name: draft.name.trim(), price, durationMinutes: minutes, category: draft.category },
      `${draft.name.trim()} added`,
      `Service added — ${draft.name.trim()} ৳${price}`,
    );
    if (ok) {
      setDraft(emptyDraft);
      setShowAdd(false);
      router.refresh();
    }
  }

  async function remove(service: Service) {
    if (!window.confirm(`Delete ${service.name}?`)) return;
    const ok = await deleteResource("services", service.id, `${service.name} deleted`, `Service removed — ${service.name}`);
    if (ok) router.refresh();
  }

  async function toggleMostBooked(next: boolean) {
    const ok = await patchResource(
      "mostBooked",
      { enabled: next },
      next ? "Most-booked combo is ON" : "Most-booked combo is OFF",
    );
    if (ok) router.refresh();
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {(["All", ...CATEGORIES] as const).map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setTab(c)}
              className={`h-9 rounded-full border px-4 text-[13.5px] font-medium ${
                tab === c ? "border-[#2F2A26] bg-[#2F2A26] text-white" : "border-[#E7E0D6] bg-white"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
        <BlackButton
          onClick={() => {
            setShowAdd(true);
            setEditing(null);
            setDraft(emptyDraft);
          }}
        >
          + Add service
        </BlackButton>
      </div>

      {(showAdd || editing) && (
        <Card>
          <h2 className="mb-4 text-[15px] font-semibold">{editing ? `Edit — ${editing.name}` : "Add a service"}</h2>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-4">
            <input className={inputClass} value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} placeholder="Service name" aria-label="Service name" />
            <input className={inputClass} type="number" min={1} value={draft.price} onChange={(e) => setDraft({ ...draft, price: e.target.value })} placeholder="Price (৳)" aria-label="Price in taka" />
            <input className={inputClass} type="number" min={1} value={draft.durationMinutes} onChange={(e) => setDraft({ ...draft, durationMinutes: e.target.value })} placeholder="Duration (min)" aria-label="Duration in minutes" />
            <select className={inputClass} value={draft.category} onChange={(e) => setDraft({ ...draft, category: e.target.value as Service["category"] })} aria-label="Category">
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
          <div className="mt-4 flex gap-3">
            <BlackButton onClick={editing ? saveEdit : saveNew}>{editing ? "Save changes" : "Add service"}</BlackButton>
            <button type="button" className="text-[14px] font-medium text-[#78716C]" onClick={() => { setEditing(null); setShowAdd(false); }}>
              Cancel
            </button>
          </div>
        </Card>
      )}

      <Card className="overflow-x-auto">
        <table className="w-full min-w-[640px] text-left text-[14px]">
          <thead>
            <tr className="text-[12.5px] text-[#78716C]">
              <th className="pb-3 font-medium">Service</th>
              <th className="pb-3 font-medium">Price</th>
              <th className="pb-3 font-medium">Duration</th>
              <th className="pb-3 font-medium">Category</th>
              <th className="pb-3 font-medium">Most booked</th>
              <th className="pb-3 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {shown.map((s, i) => (
              <tr key={s.id} className={i % 2 === 0 ? "bg-[#F7F5F0]/60" : ""}>
                <td className="py-3 font-medium">{s.name}</td>
                <td className="py-3 font-semibold">{m(s.price)}</td>
                <td className="py-3 text-[#78716C]">{fmt(s.durationMinutes)}</td>
                <td className="py-3 text-[#78716C]">{s.category}</td>
                <td className="py-3 text-[#92745B]">
                  {s.name === "Skin fade" && mostBooked.enabled ? `ON — combo ${m(mostBooked.price)}` : "—"}
                </td>
                <td className="py-3">
                  <button type="button" className="font-medium text-[#92745B]" onClick={() => startEdit(s)}>Edit</button>
                  <span className="mx-1.5 text-[#A8A29E]">·</span>
                  <button type="button" className="font-medium text-[#78716C]" onClick={() => remove(s)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <Card>
          <h2 className="mb-3 text-[15px] font-semibold">Most booked</h2>
          <p className="text-[14px] font-medium">
            {mostBooked.name} — {fmt(mostBooked.minutes)} — from {m(mostBooked.price)}
          </p>
          <div className="mt-4 flex items-center gap-3">
            <Toggle on={mostBooked.enabled} onChange={toggleMostBooked} label="Most-booked combo" />
            <span className="text-[13px] text-[#78716C]">Toggle ON for the combo — not the ৳5,650 skin fade alone</span>
          </div>
        </Card>
        <Card>
          <h2 className="mb-3 text-[15px] font-semibold">Subtotals</h2>
          {(["Cuts", "Colour", "Grooming", "Care", "Beard", "Kids"] as const).map(
            (category) =>
              services.some((s) => s.category === category) && (
                <p key={category} className="text-[14px]">
                  {category} {m(subtotalByCategory(category))} = {subtotalLine(category)}
                </p>
              ),
          )}
          <p className="mt-1 text-[14px] font-semibold text-[#92745B]">
            All {services.length} services {m(total)}
          </p>
        </Card>
      </div>

      <p className="text-[13px] text-[#78716C]">Combo ৳6,900 is not the ৳5,650 skin-fade-alone price — keep both.</p>
      <SampleNote />
    </div>
  );
}
