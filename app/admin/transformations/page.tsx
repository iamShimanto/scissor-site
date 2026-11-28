import type { Metadata } from "next";
import { getAdminData } from "@/lib/admin-store";
import TransformationsGrid from "@/components/admin/transformations-grid";

export const metadata: Metadata = { title: "Transformations · Scissor Admin" };

export default function AdminTransformationsPage() {
  return <TransformationsGrid data={getAdminData()} />;
}
