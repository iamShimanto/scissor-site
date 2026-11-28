import type { Metadata } from "next";
import { getAdminData } from "@/lib/admin-store";
import MediaLibrary from "@/components/admin/media-library";

export const metadata: Metadata = { title: "Media Library · Scissor Admin" };

export default function AdminMediaPage() {
  return <MediaLibrary data={getAdminData()} />;
}
