import type { Metadata } from "next";
import { getAdminData } from "@/lib/admin-store";
import DashboardOverview from "@/components/admin/dashboard-overview";

export const metadata: Metadata = { title: "Dashboard Overview · Scissor Admin" };

export default function AdminDashboardPage() {
  return <DashboardOverview data={getAdminData()} />;
}
