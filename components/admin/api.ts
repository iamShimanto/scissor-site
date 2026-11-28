// Tiny client-side helper for the admin API. Every mutation toasts so the
// admin always gets instant feedback, and refreshes the server-rendered
// page so the new value shows up right away.

"use client";

import toast from "react-hot-toast";

async function call(path: string, init: RequestInit): Promise<boolean> {
  try {
    const res = await fetch(path, {
      ...init,
      headers: { "Content-Type": "application/json", ...(init.headers ?? {}) },
    });
    if (!res.ok) {
      const body = await res.json().catch(() => ({}));
      toast.error(body.error ?? "Something went wrong — nothing was saved");
      return false;
    }
    return true;
  } catch {
    toast.error("Could not reach the server — nothing was saved");
    return false;
  }
}

export async function patchResource(
  resource: string,
  patch: Record<string, unknown>,
  successMessage: string,
  activity?: string,
): Promise<boolean> {
  const ok = await call(`/api/admin/${resource}`, {
    method: "PATCH",
    body: JSON.stringify({ ...patch, _activity: activity }),
  });
  if (ok) toast.success(successMessage);
  return ok;
}

export async function addResource(
  resource: string,
  item: Record<string, unknown>,
  successMessage: string,
  activity?: string,
): Promise<boolean> {
  const ok = await call(`/api/admin/${resource}`, {
    method: "POST",
    body: JSON.stringify({ ...item, _activity: activity }),
  });
  if (ok) toast.success(successMessage);
  return ok;
}

export async function deleteResource(
  resource: string,
  id: string,
  successMessage: string,
  activity?: string,
): Promise<boolean> {
  const ok = await call(
    `/api/admin/${resource}?id=${encodeURIComponent(id)}${activity ? `&activity=${encodeURIComponent(activity)}` : ""}`,
    { method: "DELETE" },
  );
  if (ok) toast.success(successMessage);
  return ok;
}

/** Sign out of the admin: clears the session cookie. The caller
    navigates away (useRouter) — this helper only ends the session. */
export async function signOut(): Promise<boolean> {
  try {
    const res = await fetch("/api/admin/logout", { method: "POST" });
    return res.ok;
  } catch {
    // Even if the call fails, the session cookie is the only thing
    // keeping the admin open — leaving the page ends the visit either way.
    return false;
  }
}
