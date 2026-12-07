import { createHmac, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";

export const COOKIE = "admin-session";

// Token sesi diturunkan dari ADMIN_PASSWORD. Ganti password = semua sesi lama tidak berlaku.
export function sessionToken() {
  const pw = process.env.ADMIN_PASSWORD;
  if (!pw) throw new Error("ADMIN_PASSWORD belum diisi di .env.local");
  return createHmac("sha256", pw).update("wedding-admin-session").digest("hex");
}

export function passwordMatches(input: string) {
  const pw = process.env.ADMIN_PASSWORD ?? "";
  if (!pw) return false;
  const a = createHmac("sha256", "cmp").update(input).digest();
  const b = createHmac("sha256", "cmp").update(pw).digest();
  return timingSafeEqual(a, b);
}

export async function isAdmin() {
  try {
    const value = (await cookies()).get(COOKIE)?.value;
    if (!value) return false;
    const a = Buffer.from(value);
    const b = Buffer.from(sessionToken());
    return a.length === b.length && timingSafeEqual(a, b);
  } catch {
    return false;
  }
}