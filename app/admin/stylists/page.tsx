import type { Metadata } from "next";
import { getAdminData } from "@/lib/admin-store";
import StylistsTeam from "@/components/admin/stylists-team";

export const metadata: Metadata = { title: "Stylists / Team · Scissor Admin" };

export default function AdminStylistsPage() {
  return <StylistsTeam data={getAdminData()} />;
}
