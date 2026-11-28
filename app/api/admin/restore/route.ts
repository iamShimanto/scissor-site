import { NextResponse, type NextRequest } from "next/server";
import { getAdminData, saveAdminData } from "@/lib/admin-store";
import { hasValidSession } from "@/lib/admin-auth";
import { seedAdminData, type AdminData } from "@/lib/admin-data";

// Restore a backup file (the JSON downloaded from GET /api/admin/backup).
// Only known top-level keys are accepted; anything else is rejected so a
// stray file can never corrupt the store.
// Session-checked here too, like the [resource] handlers — the proxy is
// the first gate, never the only one.
export async function POST(req: NextRequest) {
  if (!hasValidSession(req.cookies)) {
    return NextResponse.json({ error: "Unauthorized — please sign in" }, { status: 401 });
  }
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Body must be valid JSON" }, { status: 400 });
  }
  if (body === null || typeof body !== "object" || Array.isArray(body)) {
    return NextResponse.json({ error: "Backup must be a JSON object" }, { status: 422 });
  }
  const seed = seedAdminData();
  const unknown = Object.keys(body).filter((key) => !(key in seed));
  if (unknown.length > 0) {
    return NextResponse.json(
      { error: `Unknown top-level keys in backup: ${unknown.join(", ")}` },
      { status: 422 },
    );
  }
  const restored = { ...seed, ...(body as Partial<AdminData>) } as AdminData;
  saveAdminData(restored);
  return NextResponse.json({ ok: true, restoredAt: new Date().toISOString() });
}

export async function GET(req: NextRequest) {
  if (!hasValidSession(req.cookies)) {
    return NextResponse.json({ error: "Unauthorized — please sign in" }, { status: 401 });
  }
  return NextResponse.json(getAdminData());
}
