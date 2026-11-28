// ADM-04 · Stylists / Team — 4 stylist cards with real photos, the shift
// table (Tue–Sun 9–8, Mon off) and add-stylist.

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import toast from "react-hot-toast";
import { BlackButton, Card, SampleNote, inputClass } from "./ui";
import { addResource } from "./api";
import type { AdminData } from "@/lib/admin-data";

export default function StylistsTeam({ data }: { data: AdminData }) {
  const router = useRouter();
  const [showAdd, setShowAdd] = useState(false);
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [specialty, setSpecialty] = useState("");
  const { stylists } = data;
  const totalToday = stylists.reduce((n, s) => n + s.todayBookings, 0);

  async function saveNew() {
    if (!name.trim() || !role.trim()) {
      toast.error("Give the stylist a name and a role");
      return;
    }
    const ok = await addResource(
      "stylists",
      { name: name.trim(), role: role.trim(), specialty: specialty.trim() || "Cuts", rating: 4.9, todayBookings: 0, photo: "/photos/a04-marcus.jpg" },
      `${name.trim()} added to the team`,
      `Stylist added — ${name.trim()}`,
    );
    if (ok) {
      setName("");
      setRole("");
      setSpecialty("");
      setShowAdd(false);
      router.refresh();
    }
  }

  return (
    <div className="space-y-5">
      <div className="flex justify-end">
        <BlackButton onClick={() => setShowAdd(true)}>+ Add stylist</BlackButton>
      </div>

      {showAdd && (
        <Card>
          <h2 className="mb-4 text-[15px] font-semibold">Add a stylist</h2>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
            <input className={inputClass} value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" aria-label="Stylist name" />
            <input className={inputClass} value={role} onChange={(e) => setRole(e.target.value)} placeholder="Role — e.g. Senior barber" aria-label="Stylist role" />
            <input className={inputClass} value={specialty} onChange={(e) => setSpecialty(e.target.value)} placeholder="Specialty — e.g. Skin fades" aria-label="Stylist specialty" />
          </div>
          <div className="mt-4 flex gap-3">
            <BlackButton onClick={saveNew}>Add stylist</BlackButton>
            <button type="button" className="text-[14px] font-medium text-[#78716C]" onClick={() => setShowAdd(false)}>Cancel</button>
          </div>
        </Card>
      )}

      <div className="grid grid-cols-1 gap-5 md:grid-cols-4">
        {stylists.map((s) => (
          <Card key={s.id} className="p-4">
            <div className="relative h-[210px] overflow-hidden rounded-[20px]">
              <Image src={s.photo} alt={`${s.name} — ${s.role}`} fill className="object-cover" sizes="300px" />
            </div>
            <h3 className="mt-4 text-[16px] font-semibold">{s.name}</h3>
            <p className="mt-0.5 text-[13.5px] text-[#78716C]">{s.role} · {s.specialty}</p>
            <p className="mt-1.5 text-[13.5px] font-semibold text-[#92745B]">{s.rating.toFixed(1)} ★</p>
            <p className="mt-0.5 text-[13.5px] font-medium">Today: {s.todayBookings} bookings</p>
          </Card>
        ))}
      </div>

      <Card className="overflow-x-auto">
        <h2 className="mb-4 text-[15px] font-semibold">Shifts — Tue–Sun 9 am to 8 pm · Mon off</h2>
        <table className="w-full min-w-[480px] text-left text-[14px]">
          <thead>
            <tr className="text-[12.5px] text-[#78716C]">
              <th className="pb-3 font-medium">Stylist</th>
              <th className="pb-3 font-medium">Days</th>
              <th className="pb-3 font-medium">Hours</th>
              <th className="pb-3 font-medium">Today</th>
            </tr>
          </thead>
          <tbody>
            {stylists.map((s, i) => (
              <tr key={s.id} className={i % 2 === 0 ? "bg-[#F7F5F0]/60" : ""}>
                <td className="py-3 font-medium">{s.name}</td>
                <td className="py-3 text-[#78716C]">Tue–Sun</td>
                <td className="py-3 text-[#78716C]">9 am – 8 pm</td>
                <td className="py-3 font-medium text-[#92745B]">{s.todayBookings} bookings</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      <p className="text-[13px] text-[#78716C]">
        12 stylists on the floor · {stylists.length} featured here · Mon off for all ·{" "}
        {stylists.map((s) => s.todayBookings).join("+")} = {totalToday} of 18 today
      </p>
      <SampleNote />
    </div>
  );
}
