import type { Metadata } from "next";
import { getAdminData } from "@/lib/admin-store";
import ContentEditor from "@/components/admin/content-editor";

export const metadata: Metadata = { title: "Content Control · Scissor Admin" };

export default function AdminContentPage() {
  return <ContentEditor data={getAdminData()} />;
}
