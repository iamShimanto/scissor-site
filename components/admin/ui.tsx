// Shared building blocks for the admin pages — cream cards, tan accents,
// status chips and toggles, all matching the DS-01 tokens.

import type { ReactNode } from "react";

export const cream = "#F7F5F0";
export const dark = "#2F2A26";
export const tan = "#92745B";
export const border = "#E7E0D6";

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <section
      className={`rounded-[14px] border bg-white p-5 ${className}`}
      style={{ borderColor: border }}
    >
      {children}
    </section>
  );
}

export function CardTitle({ children, sub }: { children: ReactNode; sub?: string }) {
  return (
    <div className="mb-4">
      <h2 className="text-[15px] font-semibold text-[#1C1917]">{children}</h2>
      {sub ? <p className="mt-0.5 text-[13px] text-[#78716C]">{sub}</p> : null}
    </div>
  );
}

export function StatusChip({ status }: { status: string }) {
  const map: Record<string, string> = {
    Confirmed: "bg-[#DCFCE7] text-[#15803D]",
    Completed: "bg-[#DCFCE7] text-[#15803D]",
    Pending: "bg-[#FEF3C7] text-[#B45309]",
    Cancelled: "bg-[#FEE2E2] text-[#B91C1C]",
    "No-show": "bg-[#FEE2E2] text-[#B91C1C]",
    Active: "text-[#16A34A]",
    Open: "text-[#16A34A]",
    Closed: "text-[#DC2626]",
    Delivered: "text-[#16A34A]",
    Regular: "text-[#92745B]",
    New: "text-[#92745B]",
  };
  const pill = ["Confirmed", "Completed", "Pending", "Cancelled", "No-show"].includes(status);
  return (
    <span
      className={`${pill ? "inline-flex h-[26px] items-center rounded-full px-2.5 text-[12.5px] font-semibold" : "text-[13px] font-medium"} ${map[status] ?? "text-[#78716C]"}`}
    >
      {status}
    </span>
  );
}

export function Toggle({
  on,
  onChange,
  label,
}: {
  on: boolean;
  onChange: (next: boolean) => void;
  label: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={label}
      onClick={() => onChange(!on)}
      className={`inline-flex h-[28px] w-[52px] shrink-0 items-center rounded-full px-1 transition-colors ${
        on ? "justify-end bg-[#92745B]" : "justify-start bg-[#E7E0D6]"
      }`}
    >
      <span className="flex h-[20px] min-w-[40px] items-center justify-center rounded-full bg-white px-2 text-[11px] font-semibold text-[#1C1917]">
        {on ? "ON" : "OFF"}
      </span>
    </button>
  );
}

export function BlackButton({
  children,
  onClick,
  type = "button",
  className = "",
}: {
  children: ReactNode;
  onClick?: () => void;
  type?: "button" | "submit";
  className?: string;
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`inline-flex h-11 items-center justify-center rounded-full bg-[#111111] px-6 text-[15px] font-semibold text-white hover:bg-[#2F2A26] ${className}`}
    >
      {children}
    </button>
  );
}

export function OutlineButton({
  children,
  onClick,
  className = "",
}: {
  children: ReactNode;
  onClick?: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex h-11 items-center justify-center rounded-full border bg-white px-6 text-[15px] font-semibold text-[#1C1917] hover:bg-[#F7F5F0] ${className}`}
      style={{ borderColor: border }}
    >
      {children}
    </button>
  );
}

export function Field({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[13px] font-medium text-[#78716C]">{label}</span>
      {children}
    </label>
  );
}

export const inputClass =
  "h-11 w-full rounded-[12px] border bg-white px-3.5 text-[14px] text-[#1C1917] outline-none placeholder:text-[#A8A29E] focus:border-[#92745B]";

export function SampleNote({ children }: { children?: ReactNode }) {
  return (
    <p className="mt-6 text-[12.5px] text-[#A8A29E]">
      {children ?? "Sample data for layout only · 28 Nov 2026"}
    </p>
  );
}
