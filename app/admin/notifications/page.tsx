import type { Metadata } from "next";
import { getAdminData } from "@/lib/admin-store";
import NotificationsPanel from "@/components/admin/notifications-panel";

export const metadata: Metadata = { title: "Notifications · Scissor Admin" };

export default function AdminNotificationsPage() {
  return <NotificationsPanel data={getAdminData()} />;
}
