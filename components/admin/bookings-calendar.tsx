// ADM-02 · Bookings — week calendar (Tue–Sun open, Mon closed), status
// filters and the 8-row list. Statuses can be changed inline; the change
// persists and the today strip counts update with it.

"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Card, SampleNote } from "./ui";
import { money } from "@/lib/admin-data";
import { patchResource } from "./api";
import type { AdminData, Booking, BookingStatus } from "@/lib/admin-data";

const STATUSES: ("All" | BookingStatus)[] = [
  "All",
  "Confirmed",
  "Completed",
  "Pending",
  "Cancelled",
  "No-show",
];

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export default function BookingsCalendar({ data }: { data: AdminData }) {
  const router = useRouter();
  const [filter, setFilter] = useState<(typeof STATUSES)[number]>("All");
  const { bookings, weekSchedule } = data;

  const counts = useMemo(() => {
    const out: Record<string, number> = { Confirmed: 0, Completed: 0, Pending: 0, Cancelled: 0, "No-show": 0 };
    bookings.forEach((b) => {
      out[b.status] += 1;
    });
    return out;
  }, [bookings]);

  const shown = filter === "All" ? bookings.slice(0, 8) : bookings.filter((b) => b.status === filter);

  async function changeStatus(booking: Booking, status: BookingStatus) {
    const next = bookings.map((b) => (b.id === booking.id ? { ...b, status } : b));
    const ok = await patchResource(
      "bookings",
      { bookings: next },
      `${booking.customer} → ${status}`,
      `${booking.customer} booking marked ${status}`,
    );
    if (ok) router.refresh();
  }

  return (
    <div className="space-y-5">
      <div className="rounded-[14px] border border-[#E7E0D6] bg-white px-5 py-4 text-[14px] font-medium">
        Today · Sat 28 Nov 2026 — {bookings.length} bookings = {counts.Confirmed} Confirmed +{" "}
        {counts.Completed} Completed + {counts.Pending} Pending + {counts.Cancelled} Cancelled +{" "}
        {counts["No-show"]} No-show
      </div>

      <div className="flex flex-wrap gap-2">
        {STATUSES.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setFilter(s)}
            className={`h-9 rounded-full border px-4 text-[13.5px] font-medium ${
              filter === s
                ? "border-[#2F2A26] bg-[#2F2A26] text-white"
                : "border-[#E7E0D6] bg-white text-[#1C1917]"
            }`}
          >
            {s}
            {s !== "All" ? ` (${counts[s]})` : ""}
          </button>
        ))}
      </div>

      <Card>
        <h2 className="mb-4 text-[15px] font-semibold">Week view — Tue–Sun open, Mon closed</h2>
        <div className="overflow-x-auto">
          <div className="grid min-w-[720px] grid-cols-7 gap-3">
          {DAYS.map((day) => {
            const slots = weekSchedule.filter((s) => s.day === day);
            const closed = day === "Mon";
            return (
              <div key={day}>
                <p className={`mb-2 text-[13.5px] font-semibold ${closed ? "text-[#DC2626]" : ""}`}>
                  {day}
                  {closed ? " — Closed" : ""}
                </p>
                <div className="flex min-h-[150px] flex-col gap-2 rounded-[12px] border border-[#E7E0D6] bg-[#F7F5F0] p-2">
                  {slots.map((slot, i) => (
                    <span
                      key={`${slot.day}-${i}`}
                      className="rounded-[8px] bg-[#92745B] px-2.5 py-2 text-[12.5px] font-medium text-white"
                    >
                      {slot.time} {slot.name}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
          </div>
        </div>
      </Card>

      <Card className="overflow-x-auto">
        <h2 className="mb-4 text-[15px] font-semibold">Bookings — Sat 28 Nov 2026</h2>
        <table className="w-full min-w-[640px] text-left text-[14px]">
          <thead>
            <tr className="text-[12.5px] text-[#78716C]">
              <th className="pb-3 font-medium">Customer</th>
              <th className="pb-3 font-medium">Service</th>
              <th className="pb-3 font-medium">Stylist</th>
              <th className="pb-3 font-medium">Time</th>
              <th className="pb-3 font-medium">Price</th>
              <th className="pb-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {shown.map((b, i) => (
              <tr key={b.id} className={i % 2 === 0 ? "bg-[#F7F5F0]/60" : ""}>
                <td className="py-3 font-medium">{b.customer}</td>
                <td className="py-3 text-[#78716C]">{b.service}</td>
                <td className="py-3 text-[#78716C]">{b.stylist}</td>
                <td className="py-3">{b.time}</td>
                <td className="py-3 font-semibold">{money(b.price)}</td>
                <td className="py-3">
                  <select
                    value={b.status}
                    aria-label={`Status for ${b.customer}`}
                    onChange={(e) => changeStatus(b, e.target.value as BookingStatus)}
                    className="h-8 rounded-full border border-[#E7E0D6] bg-white px-2 text-[13px] font-medium outline-none"
                  >
                    {STATUSES.slice(1).map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {shown.length === 0 ? (
          <p className="py-6 text-center text-[13.5px] text-[#78716C]">No bookings with this status today.</p>
        ) : null}
      </Card>
      <SampleNote />
    </div>
  );
}
