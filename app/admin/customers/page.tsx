import type { Metadata } from "next";
import { getAdminData } from "@/lib/admin-store";
import CustomersTable from "@/components/admin/customers-table";

export const metadata: Metadata = { title: "Customers · Scissor Admin" };

export default function AdminCustomersPage() {
  return <CustomersTable data={getAdminData()} />;
}
