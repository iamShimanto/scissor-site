// ADM-01 · Dashboard Overview — stat cards, today's schedule, the week
// revenue chart, top services and the stylist leaderboard.

import { Card, CardTitle, SampleNote, StatusChip } from "./ui";
import { money } from "@/lib/admin-data";
import type { AdminData } from "@/lib/admin-data";

function Stat({ label, value, sub }: { label: string; value: string; sub: string }) {
  return (
    <Card>
      <p className="text-[13.5px] text-[#78716C]">{label}</p>
      <p className="mt-1 text-[30px] font-extrabold leading-none text-[#1C1917]">{value}</p>
      <p className="mt-2 text-[13px] text-[#A8A29E]">{sub}</p>
    </Card>
  );
}

export default function DashboardOverview({ data }: { data: AdminData }) {
  const { stats, bookings, weekRevenue, topServices, stylists } = data;
  const schedule = bookings.slice(0, 5);
  const confirmed = bookings.filter((b) => b.status === "Confirmed").length;
  const completed = bookings.filter((b) => b.status === "Completed").length;
  const weekTotal = weekRevenue.reduce((sum, d) => sum + d.amount, 0);
  const maxDay = Math.max(...weekRevenue.map((d) => d.amount));
  const maxBooked = Math.max(...topServices.map((s) => s.booked));
  const maxLeader = Math.max(...stylists.map((s) => s.todayBookings));
  const leaderTotal = stylists.reduce((sum, s) => sum + s.todayBookings, 0);

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-5">
        <Stat label="Today's bookings" value={String(stats.todayBookings)} sub={`${confirmed} Confirmed · ${completed} Completed`} />
        <Stat label="Today's revenue" value={money(stats.todayRevenue)} sub={`Week ${money(weekTotal)}`} />
        <Stat label="Pending requests" value={String(stats.pendingRequests)} sub="Confirm within the hour" />
        <Stat label="Avg rating" value={stats.rating.toFixed(1)} sub={`${stats.reviewCount} Google reviews`} />
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <Card>
          <CardTitle sub="5 of 18 shown">Today&apos;s schedule — Sat 28 Nov 2026</CardTitle>
          <ul className="divide-y divide-[#F7F5F0]">
            {schedule.map((b) => (
              <li key={b.id} className="flex flex-wrap items-center gap-x-3 gap-y-1 py-3 text-[14px] first:pt-0 last:pb-0">
                <span className="w-auto shrink-0 font-medium md:w-[150px]">
                  {b.time.replace(/ (am|pm)/, "")} · {b.customer}
                </span>
                <span className="order-4 basis-full text-[#78716C] md:order-none md:min-w-0 md:flex-1 md:basis-auto">
                  {b.service} · {b.stylist.split(" ")[0]}
                </span>
                <span className="font-semibold">{money(b.price)}</span>
                <StatusChip status={b.status} />
              </li>
            ))}
          </ul>
        </Card>

        <Card>
          <CardTitle sub="Daily takings, Mon–Sun">Revenue this week — {money(weekTotal)}</CardTitle>
          <div className="flex items-end justify-between gap-1 pt-2 md:gap-3">
            {weekRevenue.map((d) => (
              <div key={d.day} className="flex flex-1 flex-col items-center gap-2">
                <span className="text-[10px] font-medium text-[#78716C] md:text-[12px]">{money(d.amount)}</span>
                <div
                  className="w-full max-w-[52px] rounded-t-[6px] bg-[#92745B]"
                  style={{ height: `${Math.round((d.amount / maxDay) * 130)}px` }}
                />
                <span className="text-[11px] text-[#78716C] md:text-[12.5px]">{d.day}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <Card>
          <CardTitle>Top services today</CardTitle>
          <ul className="space-y-5">
            {topServices.map((s) => (
              <li key={s.name} className="flex items-center gap-4 text-[14px]">
                <span className="w-[130px] font-medium">{s.name}</span>
                <span className="h-2.5 flex-1 overflow-hidden rounded-full bg-[#F7F5F0]">
                  <span
                    className="block h-full rounded-full bg-[#92745B]"
                    style={{ width: `${(s.booked / maxBooked) * 100}%` }}
                  />
                </span>
                <span className="text-[#78716C]">{s.booked} booked</span>
              </li>
            ))}
          </ul>
        </Card>

        <Card>
          <CardTitle>Stylist leaderboard — today</CardTitle>
          <ul className="space-y-5">
            {[...stylists]
              .sort((a, b) => b.todayBookings - a.todayBookings)
              .map((s) => (
                <li key={s.id} className="flex items-center gap-4 text-[14px]">
                  <span className="w-[130px] font-medium">{s.name}</span>
                  <span className="h-2.5 flex-1 overflow-hidden rounded-full bg-[#F7F5F0]">
                    <span
                      className="block h-full rounded-full bg-[#92745B]"
                      style={{ width: `${(s.todayBookings / maxLeader) * 100}%` }}
                    />
                  </span>
                  <span className="text-[#78716C]">{s.todayBookings} bookings</span>
                </li>
              ))}
          </ul>
          <p className="mt-5 text-[13px] text-[#92745B]">
            {stylists.map((s) => s.todayBookings).join("+")} = {leaderTotal} of {stats.todayBookings} — 2 unassigned / walk-in
          </p>
        </Card>
      </div>

      <p className="text-[13px] text-[#78716C]">
        Today {stats.todayBookings} = {confirmed} Confirmed + {completed} Completed +{" "}
        {bookings.filter((b) => b.status === "Pending").length} Pending +{" "}
        {bookings.filter((b) => b.status === "Cancelled").length} Cancelled +{" "}
        {bookings.filter((b) => b.status === "No-show").length} No-show · Week {money(weekTotal)}
      </p>
      <SampleNote />
    </div>
  );
}
