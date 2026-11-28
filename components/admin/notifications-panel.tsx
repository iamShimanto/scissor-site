// ADM-14 · Notifications — the 4 templates with SMS / Email toggles and
// the delivery log. Editing a template's message persists it.

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { Card, SampleNote, Toggle } from "./ui";
import { patchResource } from "./api";
import type { AdminData } from "@/lib/admin-data";

export default function NotificationsPanel({ data }: { data: AdminData }) {
  const router = useRouter();
  const [editing, setEditing] = useState<string | null>(null);
  const [draft, setDraft] = useState("");
  const { notifications } = data;

  async function save(next: typeof notifications.templates, message: string) {
    const ok = await patchResource("notifications", { templates: next }, message);
    if (ok) router.refresh();
  }

  function toggleChannel(id: string, channel: "sms" | "email", value: boolean) {
    save(
      notifications.templates.map((t) => (t.id === id ? { ...t, [channel]: value } : t)),
      "Notification settings saved",
    );
  }

  function saveDescription(id: string) {
    if (!draft.trim()) {
      toast.error("The message cannot be empty");
      return;
    }
    save(
      notifications.templates.map((t) => (t.id === id ? { ...t, description: draft.trim() } : t)),
      "Template message saved",
    );
    setEditing(null);
  }

  return (
    <div className="space-y-5">
      <Card>
        <h2 className="mb-5 text-[15px] font-semibold">Notification templates</h2>
        <ul className="divide-y divide-[#F7F5F0]">
          {notifications.templates.map((t) => (
            <li key={t.id} className="py-5 first:pt-0 last:pb-0">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="min-w-0 flex-1">
                  <h3 className="text-[14.5px] font-semibold">{t.name}</h3>
                  {editing === t.id ? (
                    <input
                      value={draft}
                      onChange={(e) => setDraft(e.target.value)}
                      aria-label={`Message for ${t.name}`}
                      className="mt-2 h-10 w-full max-w-[520px] rounded-[10px] border border-[#E7E0D6] px-3 text-[13.5px] outline-none focus:border-[#92745B]"
                    />
                  ) : (
                    <p className="mt-0.5 text-[13.5px] text-[#78716C]">{t.description}</p>
                  )}
                </div>
                <div className="flex items-center gap-4">
                  <span className="flex items-center gap-2 text-[13px] font-medium text-[#92745B]">
                    SMS
                    <Toggle on={t.sms} onChange={(v) => toggleChannel(t.id, "sms", v)} label={`SMS for ${t.name}`} />
                  </span>
                  <span className="flex items-center gap-2 text-[13px] font-medium text-[#92745B]">
                    Email
                    <Toggle on={t.email} onChange={(v) => toggleChannel(t.id, "email", v)} label={`Email for ${t.name}`} />
                  </span>
                  {editing === t.id ? (
                    <button type="button" className="font-medium text-[#92745B] text-[13.5px]" onClick={() => saveDescription(t.id)}>Save</button>
                  ) : (
                    <button
                      type="button"
                      className="font-medium text-[#92745B] text-[13.5px]"
                      onClick={() => {
                        setEditing(t.id);
                        setDraft(t.description);
                      }}
                    >
                      Edit
                    </button>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </Card>

      <Card>
        <h2 className="mb-4 text-[15px] font-semibold">Notification log</h2>
        <ul className="divide-y divide-[#F7F5F0]">
          {notifications.log.map((entry, i) => (
            <li key={i} className="flex flex-wrap items-center gap-x-4 gap-y-1 py-3.5 text-[14px] first:pt-0 last:pb-0">
              <span className="w-[86px] shrink-0 text-[#78716C] md:w-[130px]">{entry.time}</span>
              <span className="min-w-0 flex-1">{entry.text}</span>
              <span className="font-medium text-[#16A34A]">{entry.status}</span>
            </li>
          ))}
        </ul>
      </Card>

      <p className="text-[13px] text-[#78716C]">Reminder goes 24h before · Review request after the visit.</p>
      <SampleNote />
    </div>
  );
}
