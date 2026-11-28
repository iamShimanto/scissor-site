// ADM-05 · Customers — the 7 reviewers as customers, with the Daniel
// detail panel showing the working: Skin fade ৳5,650 + beard combo ৳6,900 = ৳12,550.
// Spend is shown only where it is known; other totals stay "—".

"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import toast from "react-hot-toast";
import { BlackButton, Card, SampleNote, inputClass } from "./ui";
import { money } from "@/lib/admin-data";
import type { AdminData, Customer } from "@/lib/admin-data";

export default function CustomersTable({ data }: { data: AdminData }) {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<Customer>(data.customers[0]);
  const { customers } = data;

  const shown = useMemo(
    () =>
      customers.filter((c) => c.name.toLowerCase().includes(query.trim().toLowerCase())),
    [customers, query],
  );

  return (
    <div className="space-y-5">
      <div className="flex flex-col items-stretch gap-3 md:flex-row md:items-center md:justify-between">
        <input
          className={`${inputClass} w-full md:max-w-[480px]`}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search customers…"
          aria-label="Search customers"
        />
        <BlackButton onClick={() => toast.success("Add customer — pick a name in the form coming from the booking flow")}>
          + Add customer
        </BlackButton>
      </div>

      <Card className="overflow-x-auto">
        <table className="w-full min-w-[560px] text-left text-[14px]">
          <thead>
            <tr className="text-[12.5px] text-[#78716C]">
              <th className="pb-3 font-medium">Customer</th>
              <th className="pb-3 font-medium">Last service</th>
              <th className="pb-3 font-medium">Visits</th>
              <th className="pb-3 font-medium">Spend</th>
              <th className="pb-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {shown.map((c, i) => (
              <tr
                key={c.id}
                onClick={() => setSelected(c)}
                className={`cursor-pointer ${i % 2 === 0 ? "bg-[#F7F5F0]/60" : ""} ${selected.id === c.id ? "outline outline-1 outline-[#92745B]" : ""}`}
              >
                <td className="py-3 font-medium">{c.name}</td>
                <td className="py-3 text-[#78716C]">{c.lastService}</td>
                <td className="py-3">{c.visits}</td>
                <td className="py-3 font-semibold">{c.spend === null ? "—" : money(c.spend)}</td>
                <td className="py-3 font-medium text-[#92745B]">{c.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {shown.length === 0 ? (
          <p className="py-6 text-center text-[13.5px] text-[#78716C]">No customer matches that search.</p>
        ) : null}
      </Card>

      <Card>
        <h2 className="mb-4 text-[15px] font-semibold">Customer detail — {selected.name}</h2>
        <div className="flex flex-col gap-4 md:flex-row md:gap-6">
          {selected.photo ? (
            <div className="relative h-[130px] w-[110px] shrink-0 overflow-hidden rounded-[20px]">
              <Image src={selected.photo} alt={selected.name} fill className="object-cover" sizes="110px" />
            </div>
          ) : (
            <div className="flex h-[130px] w-[110px] shrink-0 items-center justify-center rounded-[20px] bg-[#92745B] text-[32px] font-bold text-white">
              {selected.name.charAt(0)}
            </div>
          )}
          <div>
            <h3 className="text-[16px] font-semibold">{selected.name}</h3>
            {selected.id === "c1" ? (
              <>
                <p className="mt-1 text-[14px]">Skin fade — ৳5,650</p>
                <p className="text-[14px]">Skin fade and beard — ৳6,900</p>
                <p className="mt-1 text-[14px] font-semibold text-[#92745B]">Total ৳12,550 = ৳5,650 + ৳6,900</p>
              </>
            ) : (
              <>
                <p className="mt-1 text-[14px]">{selected.lastService} · {selected.visits} visit{selected.visits > 1 ? "s" : ""}</p>
                <p className="mt-1 text-[14px] text-[#78716C]">Spend — not recorded yet</p>
              </>
            )}
            <p className="mt-3 text-[13px] text-[#78716C]">Spend shown only where known — other totals not invented.</p>
            <div className="mt-4">
              <BlackButton onClick={() => toast.success(`Booking request started for ${selected.name}`)}>Book again</BlackButton>
            </div>
          </div>
        </div>
      </Card>
      <SampleNote />
    </div>
  );
}
