import type { Metadata } from "next";
import { getAdminData } from "@/lib/admin-store";
import SettingsPanel from "@/components/admin/settings-panel";

export const metadata: Metadata = { title: "Settings · Scissor Admin" };

export default function AdminSettingsPage() {
  return <SettingsPanel data={getAdminData()} />;
}
