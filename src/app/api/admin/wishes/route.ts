import { NextResponse } from "next/server";
import { z } from "zod";
import { getSql } from "@/lib/db";
import { isAdmin } from "@/lib/adminAuth";

const schema = z.object({ id: z.number().int(), approved: z.boolean() });

export async function PATCH(req: Request) {
  if (!(await isAdmin())) return NextResponse.json({ ok: false }, { status: 401 });
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ ok: false, error: "Data tidak valid" }, { status: 400 });
  try {
    const sql = getSql();
    await sql`UPDATE wishes SET approved = ${parsed.data.approved} WHERE id = ${parsed.data.id}`;
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("Admin wishes error", e);
    return NextResponse.json({ ok: false, error: "Gagal mengubah" }, { status: 500 });
  }
}
