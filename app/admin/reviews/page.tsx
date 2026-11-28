import type { Metadata } from "next";
import { getAdminData } from "@/lib/admin-store";
import ReviewsList from "@/components/admin/reviews-list";

export const metadata: Metadata = { title: "Reviews · Scissor Admin" };

export default function AdminReviewsPage() {
  return <ReviewsList data={getAdminData()} />;
}
