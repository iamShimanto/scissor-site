// ADM-15 · Settings — business profile, maintenance mode, backups
// (last backup 28 Nov 2026 01:00, download / restore), the activity log
// and system health.

"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { BlackButton, Card, OutlineButton, SampleNote, Toggle, inputClass } from "./ui";
import { patchResource } from "./api";
import type { AdminData } from "@/lib/admin-data";

export default function SettingsPanel({ data }: { data: AdminData }) {
  const router = useRouter();
  const restoreRef = useRef<HTMLInputElement>(null);
  const { settings } = data;
  const [businessName, setBusinessName] = useState(settings.businessName);
  const [address, setAddress] = useState(settings.address);
  const [phone, setPhone] = useState(settings.phone);
  const [email, setEmail] = useState(settings.email);

  async function saveProfile() {
    if (!businessName.trim() || !phone.trim()) {
      toast.error("Business name and phone are required");
      return;
    }
    const ok = await patchResource(
      "settings",
      { businessName: businessName.trim(), address, phone, email },
      "Business profile saved",
      "Business profile updated",
    );
    if (ok) router.refresh();
  }

  async function toggleMaintenance(next: boolean) {
    const ok = await patchResource(
      "settings",
      { maintenance: next },
      next ? "Maintenance mode ON — visitors see a closed page" : "Maintenance mode OFF",
      next ? "Maintenance mode turned ON" : "Maintenance mode turned OFF",
    );
    if (ok) router.refresh();
  }

  async function downloadBackup() {
    try {
      const res = await fetch("/api/admin/backup");
      if (!res.ok) throw new Error();
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "scissor-admin-backup.json";
      a.click();
      URL.revokeObjectURL(url);
      toast.success("Backup downloaded");
    } catch {
      toast.error("Could not download the backup");
    }
  }

  async function restoreBackup(file: File) {
    try {
      const text = await file.text();
      const res = await fetch("/api/admin/restore", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: text,
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        toast.error(body.error ?? "That backup could not be restored");
        return;
      }
      toast.success("Backup restored");
      router.refresh();
    } catch {
      toast.error("That backup file could not be read");
    }
  }

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <Card>
          <h2 className="mb-4 text-[15px] font-semibold">Business profile</h2>
          <div className="space-y-3">
            <input className={inputClass} value={businessName} onChange={(e) => setBusinessName(e.target.value)} aria-label="Business name" />
            <input className={inputClass} value={address} onChange={(e) => setAddress(e.target.value)} aria-label="Address" />
            <input className={inputClass} value={phone} onChange={(e) => setPhone(e.target.value)} aria-label="Phone" />
            <input className={inputClass} value={email} onChange={(e) => setEmail(e.target.value)} aria-label="Email" />
          </div>
          <div className="mt-4">
            <BlackButton onClick={saveProfile}>Save profile</BlackButton>
          </div>
        </Card>

        <Card>
          <h2 className="mb-4 text-[15px] font-semibold">Maintenance mode</h2>
          <Toggle on={settings.maintenance} onChange={toggleMaintenance} label="Maintenance mode" />
          <p className="mt-3 text-[14px] font-medium">Visitors see a closed page while ON</p>
          <p className="text-[13.5px] text-[#78716C]">Use for holidays or refits</p>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <Card>
          <h2 className="mb-4 text-[15px] font-semibold">Backups</h2>
          <p className="text-[14px] font-semibold">Last backup {settings.lastBackup}</p>
          <div className="mt-4 flex gap-3">
            <BlackButton onClick={downloadBackup}>Download</BlackButton>
            <OutlineButton onClick={() => restoreRef.current?.click()}>Restore</OutlineButton>
            <input
              ref={restoreRef}
              type="file"
              accept="application/json,.json"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) restoreBackup(file);
                e.target.value = "";
              }}
            />
          </div>
          <p className="mt-3 text-[13px] text-[#78716C]">Download saves the whole admin store as JSON. Restore replaces it.</p>
        </Card>

        <Card>
          <h2 className="mb-4 text-[15px] font-semibold">Activity log</h2>
          <ul className="space-y-2.5 text-[14px]">
            {settings.activityLog.slice(0, 5).map((entry, i) => (
              <li key={i}>
                <span className="text-[#78716C]">{entry.time}</span> — {entry.text}
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <Card>
        <h2 className="mb-4 text-[15px] font-semibold">System health</h2>
        <dl className="grid grid-cols-2 gap-y-3 text-[14px]">
          <dt className="font-medium">API</dt>
          <dd className="font-semibold text-[#16A34A]">{settings.health.api}</dd>
          <dt className="font-medium">Booking form</dt>
          <dd className="font-semibold text-[#16A34A]">{settings.health.bookingForm}</dd>
          <dt className="font-medium">Images</dt>
          <dd className="font-semibold text-[#16A34A]">{settings.health.imagesBroken} broken</dd>
        </dl>
      </Card>
      <SampleNote />
    </div>
  );
}
