import type { Metadata } from "next";
import { getAdminData } from "@/lib/admin-store";
import AdminsRoles from "@/components/admin/admins-roles";

export const metadata: Metadata = { title: "Admins & Roles · Scissor Admin" };

export default function AdminAdminsPage() {
  return <AdminsRoles data={getAdminData()} />;
}
