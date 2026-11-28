// ADM-12 · Admins & Roles — the 4 roles, the 3 admins and the invite
// form. The admin names (A. Rahman / S. Malik / J. Khan) are the board's
// placeholder names, kept exactly as designed — do not "fix" them.

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { BlackButton, Card, SampleNote, inputClass } from "./ui";
import { addResource } from "./api";
import type { AdminData } from "@/lib/admin-data";

export default function AdminsRoles({ data }: { data: AdminData }) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("Manager");
  const { roles, admins } = data;

  async function sendInvite() {
    if (!name.trim() || !email.trim()) {
      toast.error("Give the invite a name and an email address");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      toast.error("That email address does not look right");
      return;
    }
    const ok = await addResource(
      "admins",
      { name: name.trim(), email: email.trim(), role, status: "Invited" },
      `Invite sent to ${name.trim()}`,
      `Admin invited — ${name.trim()} (${role})`,
    );
    if (ok) {
      setName("");
      setEmail("");
      router.refresh();
    }
  }

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <Card className="overflow-x-auto">
          <h2 className="mb-4 text-[15px] font-semibold">Roles</h2>
          <table className="w-full min-w-[420px] text-left text-[14px]">
            <thead>
              <tr className="text-[12.5px] text-[#78716C]">
                <th className="pb-3 font-medium">Role</th>
                <th className="pb-3 font-medium">Access</th>
                <th className="pb-3 font-medium">People</th>
              </tr>
            </thead>
            <tbody>
              {roles.map((r, i) => (
                <tr key={r.name} className={i % 2 === 0 ? "bg-[#F7F5F0]/60" : ""}>
                  <td className="py-3 font-medium">{r.name}</td>
                  <td className="py-3 text-[#78716C]">{r.access}</td>
                  <td className="py-3 font-medium text-[#92745B]">{r.people}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>

        <Card>
          <h2 className="mb-4 text-[15px] font-semibold">Admins — {admins.length}</h2>
          <ul className="space-y-5">
            {admins.map((a) => (
              <li key={a.id} className="flex items-center gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#92745B] text-[16px] font-bold text-white">
                  {a.name.charAt(0)}
                </span>
                <span className="flex-1">
                  <span className="block text-[14.5px] font-semibold">{a.name}</span>
                  <span className="block text-[13px] text-[#78716C]">{a.role}</span>
                </span>
                <span className={`text-[13.5px] font-medium ${a.status === "Active" ? "text-[#16A34A]" : "text-[#92745B]"}`}>
                  {a.status}
                </span>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <Card>
        <h2 className="mb-4 text-[15px] font-semibold">Invite admin</h2>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-[1fr_1fr]">
          <input className={inputClass} value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" aria-label="Full name" />
          <input className={inputClass} value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email address" type="email" aria-label="Email address" />
          <select className={inputClass} value={role} onChange={(e) => setRole(e.target.value)} aria-label="Role">
            {roles.map((r) => (
              <option key={r.name} value={r.name}>{r.name}</option>
            ))}
          </select>
          <div>
            <BlackButton onClick={sendInvite}>Send invite</BlackButton>
          </div>
        </div>
      </Card>
      <SampleNote />
    </div>
  );
}
