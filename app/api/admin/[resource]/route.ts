import { NextResponse, type NextRequest } from "next/server";
import {
  addToResource,
  getAdminData,
  patchResource,
  removeFromResource,
  type AdminResource,
} from "@/lib/admin-store";
import { hasValidSession } from "@/lib/admin-auth";

// Belt-and-braces: the proxy already 401s logged-out /api/admin/* calls,
// but the handlers check the session themselves too, so a proxy matcher
// slip can never open the admin API on its own.
function authed(req: NextRequest): boolean {
  return hasValidSession(req.cookies);
}

function unauthorized(): NextResponse {
  return NextResponse.json({ error: "Unauthorized — please sign in" }, { status: 401 });
}

const RESOURCES: AdminResource[] = [
  "stats",
  "weekRevenue",
  "topServices",
  "bookings",
  "weekSchedule",
  "services",
  "mostBooked",
  "stylists",
  "customers",
  "transformations",
  "lookbook",
  "reviews",
  "content",
  "offers",
  "seo",
  "roles",
  "admins",
  "media",
  "notifications",
  "settings",
];

function isResource(value: string): value is AdminResource {
  return (RESOURCES as string[]).includes(value);
}

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ resource: string }> },
) {
  if (!authed(_req)) return unauthorized();
  const { resource } = await params;
  if (resource === "all" || resource === "backup") {
    return NextResponse.json(getAdminData());
  }
  if (!isResource(resource)) {
    return NextResponse.json({ error: `Unknown resource: ${resource}` }, { status: 404 });
  }
  return NextResponse.json(getAdminData()[resource]);
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ resource: string }> },
) {
  if (!authed(req)) return unauthorized();
  const { resource } = await params;
  if (!isResource(resource)) {
    return NextResponse.json({ error: `Unknown resource: ${resource}` }, { status: 404 });
  }
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Body must be valid JSON" }, { status: 400 });
  }
  const { _activity, ...patch } = body;
  try {
    const data = patchResource(resource, patch, typeof _activity === "string" ? _activity : undefined);
    return NextResponse.json(data[resource]);
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Validation failed" },
      { status: 422 },
    );
  }
}

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ resource: string }> },
) {
  if (!authed(req)) return unauthorized();
  const { resource } = await params;
  if (!isResource(resource)) {
    return NextResponse.json({ error: `Unknown resource: ${resource}` }, { status: 404 });
  }
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Body must be valid JSON" }, { status: 400 });
  }
  const { _activity, ...item } = body;
  if (!item.id || typeof item.id !== "string") {
    item.id = `${resource.slice(0, 2)}-${Date.now().toString(36)}`;
  }
  try {
    const data = addToResource(resource, item, typeof _activity === "string" ? _activity : undefined);
    return NextResponse.json(data[resource], { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Validation failed" },
      { status: 422 },
    );
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ resource: string }> },
) {
  if (!authed(req)) return unauthorized();
  const { resource } = await params;
  if (!isResource(resource)) {
    return NextResponse.json({ error: `Unknown resource: ${resource}` }, { status: 404 });
  }
  const id = req.nextUrl.searchParams.get("id");
  const activity = req.nextUrl.searchParams.get("activity") ?? undefined;
  if (!id) return NextResponse.json({ error: "Missing ?id=" }, { status: 400 });
  try {
    const data = removeFromResource(resource, id, activity);
    return NextResponse.json(data[resource]);
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Delete failed" },
      { status: 422 },
    );
  }
}
