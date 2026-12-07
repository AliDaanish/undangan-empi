import { NextResponse } from "next/server";
import { z } from "zod";
import { getSql } from "@/lib/db";

const schema = z.object({
  name: z.string().trim().min(1).max(60),
  status: z.enum(["hadir", "tidak", "ragu"]),
  attendees: z.number().int().min(0).max(5),
  website: z.string().max(0).optional(), // honeypot: bot biasanya mengisi
});

const deleteSchema = z.object({ token: z.string().length(36) });

export async function POST(req: Request) {
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ ok: false, error: "Data tidak valid" }, { status: 400 });

  const { name, status, attendees } = parsed.data;
  const count = status === "tidak" ? 0 : Math.max(1, attendees);
  const token = crypto.randomUUID();

  try {
    const sql = getSql();
    await sql`INSERT INTO rsvps (name, status, attendees, qr_token) VALUES (${name}, ${status}, ${count}, ${token})`;
    return NextResponse.json({ ok: true, token, status });
  } catch (e) {
    console.error("RSVP error", e);
    return NextResponse.json({ ok: false, error: "Gagal menyimpan, coba lagi" }, { status: 500 });
  }
}

// Hapus RSVP milik tamu itu sendiri (lewat token), untuk tombol "Ubah konfirmasi"
export async function DELETE(req: Request) {
  const parsed = deleteSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ ok: false, error: "Data tidak valid" }, { status: 400 });

  try {
    const sql = getSql();
    await sql`DELETE FROM rsvps WHERE qr_token = ${parsed.data.token} AND checked_in = FALSE`;
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("RSVP delete error", e);
    return NextResponse.json({ ok: false, error: "Gagal mengubah, coba lagi" }, { status: 500 });
  }
}