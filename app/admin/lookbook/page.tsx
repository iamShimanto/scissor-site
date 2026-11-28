import type { Metadata } from "next";
import { getAdminData } from "@/lib/admin-store";
import LookbookGrid from "@/components/admin/lookbook-grid";

export const metadata: Metadata = { title: "Lookbook / Gallery · Scissor Admin" };

export default function AdminLookbookPage() {
  return <LookbookGrid data={getAdminData()} />;
}
