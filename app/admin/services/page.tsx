import type { Metadata } from "next";
import { getAdminData } from "@/lib/admin-store";
import ServicesTable from "@/components/admin/services-table";

export const metadata: Metadata = { title: "Services & Pricing · Scissor Admin" };

export default function AdminServicesPage() {
  return <ServicesTable data={getAdminData()} />;
}
