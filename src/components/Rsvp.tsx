"use client";

import { useEffect, useState } from "react";
import Gift from "./Gift";
import { Reveal, SectionTitle } from "./Reveal";
import { QRCodeSVG } from "qrcode.react";
import { wedding } from "@/config/wedding";

type Saved = { token: string; name: string; status: string };
const KEY = "rsvp-saved";
const field = "w-full rounded-lg border border-gold/50 bg-white px-4 py-3 text-sm outline-none focus:border-maroon";

export default function Rsvp({ guestName }: { guestName: string }) {
  const [name, setName] = useState(guestName === "Tamu Undangan" ? "" : guestName);
  const [status, setStatus] = useState<"hadir" | "tidak" | "ragu">("hadir");
  const [attendees, setAttendees] = useState(1);
  const [website, setWebsite] = useState(""); // honeypot
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState<Saved | null>(null);

   useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (raw) setSaved(JSON.parse(raw));
    } catch {}
   }, []);

      const reset = async () => {
    if (!saved) return;
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/rsvp", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token: saved.token }),
      });
      const data = await res.json();
      if (!data.ok) throw new Error(data.error);
      try { localStorage.removeItem(KEY); } catch {}
      setSaved(null);
    } catch (e) {
      setError(e instanceof Error && e.message ? e.message : "Gagal mengubah, coba lagi");
    } finally {
      setLoading(false);
    }
  };

  const submit = async () => {
    setError("");
    if (!name.trim()) return setError("Nama wajib diisi");
    setLoading(true);
    try {
      const res = await fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, status, attendees: status === "tidak" ? 0 : attendees, website }),
      });
      const data = await res.json();
      if (!data.ok) throw new Error(data.error);
      const s = { token: data.token, name: name.trim(), status };
      setSaved(s);
      try { localStorage.setItem(KEY, JSON.stringify(s)); } catch {}
    } catch (e) {
      setError(e instanceof Error && e.message ? e.message : "Gagal mengirim, coba lagi");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="bg-maroon-soft px-6 py-20">
      <div className="mx-auto max-w-md">
        <SectionTitle eyebrow="RSVP" title="Konfirmasi Kehadiran" />
        <Reveal>
          {saved ? (
              <div className="rounded-xl bg-white p-6 text-center shadow-md">
              {saved.status === "hadir" && (
                <>
                  <p className="font-serif text-2xl font-semibold text-maroon">Terima kasih, {saved.name}!</p>
                  <p className="mt-2 text-sm leading-relaxed text-maroon-dark/80">
                    Kehadiran Anda sangat dinanti. Sampai jumpa di hari bahagia kami.
                  </p>
                  
                </>
              )}

              {saved.status === "tidak" && (
                <>
                  <p className="font-serif text-2xl font-semibold text-maroon">Mohon maaf, {saved.name}</p>
                  <p className="mt-2 text-sm leading-relaxed text-maroon-dark/80">
                    Kami memahami Anda tidak bisa hadir, dan kami sangat menghargai doa Anda. Jika berkenan memberikan tanda kasih, dapat melalui:
                  </p>
                  <Gift />
                  <p className="mt-4 text-sm text-maroon-dark/80">
                    Tunjukkan QR ini ke penerima tamu saat check-in di {wedding.venue.name}.
                  </p>
                  <div className="mx-auto mt-4 w-fit rounded-lg border border-gold/50 p-3">
                    <QRCodeSVG value={saved.token} size={180} fgColor="#4a0e17" />
                  </div>
                  <p className="mt-3 text-xs text-maroon-dark/60">Screenshot QR ini agar mudah dibuka nanti.</p>
                </>
              )}

              <button onClick={reset} className="mt-6 text-xs text-maroon underline underline-offset-2">
                Ubah konfirmasi
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <input className={field} placeholder="Nama Anda" value={name} maxLength={60} onChange={(e) => setName(e.target.value)} />
              <select className={field} value={status} onChange={(e) => setStatus(e.target.value as typeof status)}>
                <option value="hadir">Insya Allah, saya hadir</option>
                <option value="tidak">Maaf, tidak bisa hadir</option>
              </select>
              {status !== "tidak" && (
                <select className={field} value={attendees} onChange={(e) => setAttendees(Number(e.target.value))}>
                  {[1, 2, 3, 4, 5].map((n) => <option key={n} value={n}>{n} orang</option>)}
                </select>
              )}
              {/* Honeypot: disembunyikan dari manusia */}
              <input className="hidden" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} aria-hidden />
              {error && <p className="mt-4 text-sm text-red-700">{error}</p>}
                <button onClick={submit} disabled={loading}
                className="w-full rounded-full bg-maroon py-3 text-sm font-medium text-cream transition hover:bg-maroon-dark disabled:opacity-60">
                {loading ? "Mengirim..." : "Kirim Konfirmasi"}
              </button>
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}