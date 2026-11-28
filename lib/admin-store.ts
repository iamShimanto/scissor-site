// Admin persistence — demo store.
//
// DECISION: demo persistence = a local JSON file store (data/admin.json,
// seeded from lib/admin-data.ts on first read). It is the right fit for
// this demo: single admin, no auth, no concurrent writers, and the public
// site reads the same file for the shared values (services, stylists,
// content, offers, SEO, hours). The seed figures are copied from the same
// source as lib/data.ts (the public site's canonical data) — prices,
// stylist bookings, review quotes and FAQ answers must stay identical
// between the two files; the admin seed additionally carries the
// admin-only sample data (bookings, week revenue, customers, media...)
// that the public site does not need.
//
// SWAP FOR POSTGRESQL when real multi-user persistence is needed: replace
// getAdminData / saveAdminData with Prisma queries against the same
// AdminData shape, keep the API routes and the components untouched.
// The JSON file must never be treated as the production store.
//
// Reads/writes are synchronous on purpose — the admin is low-traffic and
// a whole-file read/write keeps every mutation atomic at this scale.

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
// @ts-expect-error TS5097 — the .ts extension is required for Node's
// type-stripping test runner; Next resolves the same path fine.
import { seedAdminData, type AdminData } from "./admin-data.ts";

export type AdminResource = keyof AdminData;

export function adminDataFile(): string {
  return (
    process.env.SCISSOR_ADMIN_DATA_FILE ||
    join(process.cwd(), "data", "admin.json")
  );
}

export function getAdminData(): AdminData {
  const file = adminDataFile();
  if (!existsSync(/* turbopackIgnore: true */ file)) {
    const seeded = seedAdminData();
    saveAdminData(seeded);
    return seeded;
  }
  try {
    return { ...seedAdminData(), ...JSON.parse(readFileSync(/* turbopackIgnore: true */ file, "utf8")) } as AdminData;
  } catch {
    const seeded = seedAdminData();
    saveAdminData(seeded);
    return seeded;
  }
}

export function saveAdminData(data: AdminData): void {
  const file = adminDataFile();
  mkdirSync(/* turbopackIgnore: true */ join(file, ".."), { recursive: true });
  writeFileSync(/* turbopackIgnore: true */ file, JSON.stringify(data, null, 2) + "\n", "utf8");
}

// --- validation (manual, no new deps) -------------------------------------

function bad(message: string): Error {
  return new Error(message);
}

function requireString(value: unknown, field: string): string {
  if (typeof value !== "string" || value.trim() === "") throw bad(`${field} is required`);
  return value.trim();
}

function requirePrice(value: unknown, field = "price"): number {
  if (typeof value !== "number" || !Number.isFinite(value) || value <= 0) {
    throw bad(`${field} must be a number greater than 0`);
  }
  return value;
}

function requireMinutes(value: unknown, field = "duration"): number {
  if (typeof value !== "number" || !Number.isInteger(value) || value <= 0 || value > 600) {
    throw bad(`${field} must be a whole number of minutes between 1 and 600`);
  }
  return value;
}

const BOOKING_STATUSES = ["Confirmed", "Completed", "Pending", "Cancelled", "No-show"];
const SERVICE_CATEGORIES = ["Cuts", "Colour", "Grooming", "Care", "Beard", "Kids"];

export function validateService(payload: Record<string, unknown>): void {
  requireString(payload.name, "name");
  requirePrice(payload.price);
  requireMinutes(payload.durationMinutes, "durationMinutes");
  if (payload.category !== undefined && !SERVICE_CATEGORIES.includes(String(payload.category))) {
    throw bad("category must be Cuts, Colour, Grooming, Care, Beard or Kids");
  }
}

export function validateBooking(payload: Record<string, unknown>): void {
  requireString(payload.customer, "customer");
  requireString(payload.service, "service");
  requireString(payload.stylist, "stylist");
  requireString(payload.time, "time");
  requirePrice(payload.price);
  if (payload.status !== undefined && !BOOKING_STATUSES.includes(String(payload.status))) {
    throw bad("status is not a valid booking status");
  }
}

export function validateAdminInvite(payload: Record<string, unknown>): void {
  requireString(payload.name, "name");
  const email = requireString(payload.email, "email");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw bad("email must be a valid email address");
  requireString(payload.role, "role");
}

// --- mutations ------------------------------------------------------------

function stamp(data: AdminData, text: string): void {
  const time = new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
  data.settings.activityLog = [{ time, text }, ...data.settings.activityLog].slice(0, 20);
}

function validateResource(resource: AdminResource, patch: Record<string, unknown>): void {
  if (resource === "services" && Array.isArray(patch.services)) {
    patch.services.forEach((s) => validateService(s as Record<string, unknown>));
  }
  if (resource === "bookings" && Array.isArray(patch.bookings)) {
    patch.bookings.forEach((b) => validateBooking(b as Record<string, unknown>));
  }
  if (resource === "mostBooked") {
    if (patch.price !== undefined) requirePrice(patch.price);
    if (patch.minutes !== undefined) requireMinutes(patch.minutes, "minutes");
  }
  if (resource === "offers") {
    if (patch.slotMinutes !== undefined) requireMinutes(patch.slotMinutes, "slotMinutes");
    if (patch.bufferMinutes !== undefined) {
      const b = patch.bufferMinutes;
      if (typeof b !== "number" || !Number.isInteger(b) || b < 0 || b > 120) {
        throw bad("bufferMinutes must be a whole number between 0 and 120");
      }
    }
  }
  if (resource === "seo" && patch.pageTitle !== undefined) {
    requireString(patch.pageTitle, "pageTitle");
  }
  if (resource === "content" && patch.phone !== undefined) {
    requireString(patch.phone, "phone");
  }
}

/** Merge a patch into one top-level resource and persist. Returns the new store. */
export function patchResource(
  resource: AdminResource,
  patch: Record<string, unknown>,
  activity?: string,
): AdminData {
  validateResource(resource, patch);
  const data = getAdminData();
  const current = data[resource];
  if (Array.isArray(current)) {
    if (!Array.isArray(patch[resource])) {
      throw bad(`patch for ${resource} must include the full ${resource} list`);
    }
    (data as unknown as Record<string, unknown>)[resource] = patch[resource];
  } else if (current !== null && typeof current === "object") {
    (data as unknown as Record<string, unknown>)[resource] = { ...current, ...patch };
  } else {
    (data as unknown as Record<string, unknown>)[resource] = patch[resource];
  }
  if (activity) stamp(data, activity);
  saveAdminData(data);
  return data;
}

/** Append one item to an array resource. Returns the new store. */
export function addToResource(
  resource: AdminResource,
  item: Record<string, unknown>,
  activity?: string,
): AdminData {
  if (resource === "services") validateService(item);
  if (resource === "bookings") validateBooking(item);
  if (resource === "admins") validateAdminInvite(item);
  const data = getAdminData();
  const current = data[resource];
  if (!Array.isArray(current)) throw bad(`${resource} is not a list`);
  (data as unknown as Record<string, unknown>)[resource] = [...current, item];
  if (activity) stamp(data, activity);
  saveAdminData(data);
  return data;
}

/** Remove one item (by id) from an array resource. Returns the new store. */
export function removeFromResource(
  resource: AdminResource,
  id: string,
  activity?: string,
): AdminData {
  const data = getAdminData();
  const current = data[resource];
  if (!Array.isArray(current)) throw bad(`${resource} is not a list`);
  (data as unknown as Record<string, unknown>)[resource] = current.filter(
    (item) => (item as { id?: string }).id !== id,
  );
  if (activity) stamp(data, activity);
  saveAdminData(data);
  return data;
}
