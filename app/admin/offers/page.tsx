import type { Metadata } from "next";
import { getAdminData } from "@/lib/admin-store";
import OffersSettings from "@/components/admin/offers-settings";

export const metadata: Metadata = { title: "Offers & Booking Settings · Scissor Admin" };

export default function AdminOffersPage() {
  return <OffersSettings data={getAdminData()} />;
}
