// Admin sign-in page. Dark card on the cream site background, same
// Inter type as the rest of the admin. One password field; a wrong
// password shows an error toast (react-hot-toast, the site's single
// Toaster lives in the root layout) and clears the field. On success the
// router goes to the destination (?next=, /admin by default) and
// refreshes, so the fresh session cookie is sent with the next render.

"use client";

import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import toast from "react-hot-toast";

export default function AdminLoginPage() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  async function signIn(e: React.FormEvent) {
    e.preventDefault();
    if (busy || password === "") return;
    setBusy(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) {
        toast.error(body.error ?? "Could not sign in");
        setPassword("");
        inputRef.current?.focus();
        return;
      }
      toast.success("Signed in — welcome back");
      const next = new URLSearchParams(window.location.search).get("next");
      const dest = next && next.startsWith("/admin") ? next : "/admin";
      router.push(dest);
      router.refresh();
    } catch {
      toast.error("Could not reach the server — try again");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F7F5F0] px-5 py-10">
      <div className="w-full max-w-[420px] rounded-[28px] bg-[#2F2A26] p-8 md:p-10">
        <span className="flex h-12 w-12 items-center justify-center rounded-[14px] bg-[#92745B] text-[24px] font-extrabold text-white">
          S
        </span>
        <h1 className="mt-6 text-[28px] font-bold leading-tight text-[#F7F5F0]">Scissor Admin</h1>
        <p className="mt-1.5 text-[15px] text-[#C1B3A6]">
          Sign in with the studio password to manage bookings, services and content.
        </p>

        <form onSubmit={signIn} className="mt-8">
          <label htmlFor="admin-password" className="block text-[13px] font-semibold text-[#C1B3A6]">
            Password
          </label>
          <input
            ref={inputRef}
            id="admin-password"
            type="password"
            autoComplete="current-password"
            autoFocus
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Studio password"
            className="mt-2 h-12 w-full rounded-[12px] border border-white/15 bg-white/5 px-4 text-[15px] text-[#F7F5F0] outline-none placeholder:text-[#8A7D72] focus:border-[#92745B]"
          />
          <button
            type="submit"
            disabled={busy || password === ""}
            className="mt-5 h-12 w-full rounded-full bg-[#92745B] text-[15px] font-semibold text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {busy ? "Signing in…" : "Sign in"}
          </button>
        </form>

        <p className="mt-6 text-center text-[13px] text-[#8A7D72]">
          214 Wythe Ave, Brooklyn · Tue–Sun, 9 am to 8 pm
        </p>
      </div>
    </div>
  );
}
