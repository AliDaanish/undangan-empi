import { NextResponse } from "next/server";
import { z } from "zod";
import { getSql } from "@/lib/db";

const schema = z.object({
  name: z.string().trim().min(1).max(60),
  message: z.string().trim().min(1).max(300),
  website: z.string().max(0).optional(), // honeypot
});

export async function GET() {
  try {
    const sql = getSql();
    const rows = await sql`SELECT name, message, created_at FROM wishes WHERE approved = TRUE ORDER BY id DESC LIMIT 50`;
    return NextResponse.json(
      { ok: true, wishes: rows },
      { headers: { "Cache-Control": "s-maxage=15, stale-while-revalidate=30" } }
    );
  } catch (e) {
    console.error("Wishes GET error", e);
    return NextResponse.json({ ok: false, wishes: [] }, { status: 500 });
  }
}

export async function POST(req: Request) {
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ ok: false, error: "Nama dan ucapan wajib diisi" }, { status: 400 });

  const { name, message } = parsed.data;
  try {
    const sql = getSql();
    await sql`INSERT INTO wishes (name, message) VALUES (${name}, ${message})`;
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("Wishes POST error", e);
    return NextResponse.json({ ok: false, error: "Gagal mengirim, coba lagi" }, { status: 500 });
  }
}