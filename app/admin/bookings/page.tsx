import type { Metadata } from "next";
import { getAdminData } from "@/lib/admin-store";
import BookingsCalendar from "@/components/admin/bookings-calendar";

export const metadata: Metadata = { title: "Bookings · Scissor Admin" };

export default function AdminBookingsPage() {
  return <BookingsCalendar data={getAdminData()} />;
}
