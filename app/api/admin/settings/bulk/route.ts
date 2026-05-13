import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { verifyAdmin } from "@/lib/auth";

export async function POST(req: NextRequest) {
  if (!(await verifyAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { settings } = await req.json() as { settings: Record<string, string> };
  const db = await getDb();
  
  const now = new Date().toISOString();
  
  const statements = Object.entries(settings).map(([key, value]) => {
    return db.prepare("INSERT INTO site_settings (key, value, updated_at) VALUES (?, ?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at")
             .bind(key, value, now);
  });
  
  if (statements.length > 0) {
    await db.batch(statements);
  }
  
  return NextResponse.json({ success: true });
}
