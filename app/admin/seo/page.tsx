import type { Metadata } from "next";
import { getAdminData } from "@/lib/admin-store";
import SeoAppearance from "@/components/admin/seo-appearance";

export const metadata: Metadata = { title: "SEO & Appearance · Scissor Admin" };

export default function AdminSeoPage() {
  return <SeoAppearance data={getAdminData()} />;
}
