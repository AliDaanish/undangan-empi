import { NextResponse } from "next/server";
import { getSql } from "@/lib/db";
import { isAdmin } from "@/lib/adminAuth";

export const dynamic = "force-dynamic";

export async function GET() {
  if (!(await isAdmin())) return NextResponse.json({ ok: false }, { status: 401 });
  try {
    const sql = getSql();
    const rsvps = await sql`SELECT id, name, status, attendees, created_at FROM rsvps ORDER BY id DESC`;
    const wishes = await sql`SELECT id, name, message, approved, created_at FROM wishes ORDER BY id DESC`;
    return NextResponse.json({ ok: true, rsvps, wishes });
  } catch (e) {
    console.error("Admin data error", e);
    return NextResponse.json({ ok: false, error: "Gagal memuat data" }, { status: 500 });
  }
}
