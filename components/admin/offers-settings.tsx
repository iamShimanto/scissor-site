// ADM-10 · Offers & Booking Settings — the WELCOME10 offer, the hours
// table (66 hrs/week, Mon closed), closed days, slot/buffer and the
// cancellation policy. All editable and persisted.

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { BlackButton, Card, SampleNote, Toggle, inputClass } from "./ui";
import { patchResource } from "./api";
import type { AdminData } from "@/lib/admin-data";

const WEEK = [
  { day: "Monday", open: false },
  { day: "Tuesday", open: true },
  { day: "Wednesday", open: true },
  { day: "Thursday", open: true },
  { day: "Friday", open: true },
  { day: "Saturday", open: true },
  { day: "Sunday", open: true },
];

export default function OffersSettings({ data }: { data: AdminData }) {
  const router = useRouter();
  const { offers } = data;
  const [title, setTitle] = useState(offers.title);
  const [code, setCode] = useState(offers.code);
  const [ends, setEnds] = useState(offers.ends);
  const [slot, setSlot] = useState(String(offers.slotMinutes));
  const [buffer, setBuffer] = useState(String(offers.bufferMinutes));
  const [policy, setPolicy] = useState(offers.cancellationPolicy);
  const [newClosedDate, setNewClosedDate] = useState("");
  const [newClosedLabel, setNewClosedLabel] = useState("");

  async function saveOffer() {
    if (!title.trim() || !code.trim()) {
      toast.error("The offer needs a title and a code");
      return;
    }
    const ok = await patchResource(
      "offers",
      { title: title.trim(), code: code.trim().toUpperCase(), ends },
      "Offer saved",
      `Offer updated — ${code.trim().toUpperCase()}`,
    );
    if (ok) router.refresh();
  }

  async function toggleOffer(active: boolean) {
    const ok = await patchResource("offers", { active }, active ? "Offer is live" : "Offer paused");
    if (ok) router.refresh();
  }

  async function saveBookingSettings() {
    const slotMinutes = Number(slot);
    const bufferMinutes = Number(buffer);
    if (!Number.isInteger(slotMinutes) || slotMinutes <= 0 || slotMinutes > 600) {
      toast.error("Slot length must be 1–600 minutes");
      return;
    }
    if (!Number.isInteger(bufferMinutes) || bufferMinutes < 0 || bufferMinutes > 120) {
      toast.error("Buffer must be 0–120 minutes");
      return;
    }
    const ok = await patchResource(
      "offers",
      { slotMinutes, bufferMinutes, cancellationPolicy: policy },
      "Booking settings saved",
    );
    if (ok) router.refresh();
  }

  async function addClosedDay() {
    if (!newClosedDate.trim() || !newClosedLabel.trim()) {
      toast.error("Give the closed day a date and a label");
      return;
    }
    const closedDays = [...offers.closedDays, { date: newClosedDate.trim(), label: newClosedLabel.trim() }];
    const ok = await patchResource("offers", { closedDays }, "Closed day added", `Closed day added — ${newClosedLabel.trim()}`);
    if (ok) {
      setNewClosedDate("");
      setNewClosedLabel("");
      router.refresh();
    }
  }

  async function removeClosedDay(date: string) {
    const closedDays = offers.closedDays.filter((d) => d.date !== date);
    const ok = await patchResource("offers", { closedDays }, "Closed day removed");
    if (ok) router.refresh();
  }

  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
      <div className="space-y-5">
        <Card>
          <h2 className="mb-4 text-[15px] font-semibold">Current offer</h2>
          <div className="space-y-3">
            <input className={inputClass} value={title} onChange={(e) => setTitle(e.target.value)} aria-label="Offer title" />
            <input className={inputClass} value={code} onChange={(e) => setCode(e.target.value)} aria-label="Offer code" />
            <input className={inputClass} value={ends} onChange={(e) => setEnds(e.target.value)} aria-label="Offer end date" />
          </div>
          <p className="mt-3 text-[14px] font-semibold">Code: {offers.code}</p>
          <div className="mt-3 flex items-center gap-3">
            <Toggle on={offers.active} onChange={toggleOffer} label="Offer active" />
            <span className="text-[13.5px] text-[#78716C]">Ends {offers.ends}</span>
          </div>
          <div className="mt-4">
            <BlackButton onClick={saveOffer}>Save offer</BlackButton>
          </div>
        </Card>

        <Card>
          <h2 className="mb-4 text-[15px] font-semibold">Closed days / holidays</h2>
          <ul className="space-y-2 text-[14px]">
            {offers.closedDays.map((d) => (
              <li key={d.date} className="flex items-center justify-between gap-3">
                <span>{d.date} — {d.label}</span>
                <button type="button" className="font-medium text-[#B91C1C]" onClick={() => removeClosedDay(d.date)}>Remove</button>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex flex-wrap gap-2">
            <input className={`${inputClass} min-w-0 flex-1`} value={newClosedDate} onChange={(e) => setNewClosedDate(e.target.value)} placeholder="25 Dec 2026" aria-label="Closed date" />
            <input className={`${inputClass} min-w-0 flex-1`} value={newClosedLabel} onChange={(e) => setNewClosedLabel(e.target.value)} placeholder="Christmas Day" aria-label="Closed day label" />
            <button type="button" onClick={addClosedDay} className="h-11 shrink-0 rounded-full border border-[#E7E0D6] bg-white px-5 text-[14px] font-semibold">+ Add date</button>
          </div>
        </Card>
        <p className="text-[13px] text-[#78716C]">Walk-ins welcome when a chair is free.</p>
      </div>

      <div className="space-y-5">
        <Card>
          <h2 className="mb-4 text-[15px] font-semibold">Opening hours — 66 hrs/week</h2>
          <table className="w-full text-left text-[14px]">
            <thead>
              <tr className="text-[12.5px] text-[#78716C]">
                <th className="pb-3 font-medium">Day</th>
                <th className="pb-3 font-medium">Hours</th>
                <th className="pb-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {WEEK.map((d, i) => (
                <tr key={d.day} className={i % 2 === 0 ? "bg-[#F7F5F0]/60" : ""}>
                  <td className="py-3 font-medium">{d.day}</td>
                  <td className="py-3 text-[#78716C]">{d.open ? "9 am – 8 pm" : "Closed"}</td>
                  <td className={`py-3 font-medium ${d.open ? "text-[#16A34A]" : "text-[#DC2626]"}`}>{d.open ? "Open" : "Closed"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>

        <Card>
          <h2 className="mb-4 text-[15px] font-semibold">Booking settings</h2>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            <label className="block">
              <span className="mb-1.5 block text-[13px] font-medium text-[#78716C]">Slot length (min)</span>
              <input className={inputClass} type="number" min={5} value={slot} onChange={(e) => setSlot(e.target.value)} aria-label="Slot length in minutes" />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-[13px] font-medium text-[#78716C]">Buffer between bookings (min)</span>
              <input className={inputClass} type="number" min={0} value={buffer} onChange={(e) => setBuffer(e.target.value)} aria-label="Buffer in minutes" />
            </label>
          </div>
          <label className="mt-3 block">
            <span className="mb-1.5 block text-[13px] font-medium text-[#78716C]">Cancellation policy</span>
            <input className={inputClass} value={policy} onChange={(e) => setPolicy(e.target.value)} aria-label="Cancellation policy" />
          </label>
          <div className="mt-4">
            <BlackButton onClick={saveBookingSettings}>Save booking settings</BlackButton>
          </div>
        </Card>
      </div>
      <div className="-mt-2 md:col-span-2">
        <SampleNote />
      </div>
    </div>
  );
}
