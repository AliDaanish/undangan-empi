"use client";

import { useEffect, useState } from "react";
import { Reveal, SectionTitle } from "./Reveal";

type Wish = { name: string; message: string; created_at?: string };
const field = "w-full rounded-lg border border-gold/50 bg-white px-4 py-3 text-sm outline-none focus:border-maroon";

export default function Wishes({ guestName }: { guestName: string }) {
  const [wishes, setWishes] = useState<Wish[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [name, setName] = useState(guestName === "Tamu Undangan" ? "" : guestName);
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/wishes")
      .then((r) => r.json())
      .then((d) => setWishes(d.wishes ?? []))
      .catch(() => {})
      .finally(() => setLoaded(true));
  }, []);

  const submit = async () => {
    setError("");
    if (!name.trim() || !message.trim()) return setError("Nama dan ucapan wajib diisi");
    setLoading(true);
    try {
      const res = await fetch("/api/wishes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, message, website }),
      });
      const data = await res.json();
      if (!data.ok) throw new Error(data.error);
      setWishes((w) => [{ name: name.trim(), message: message.trim(), created_at: new Date().toISOString() }, ...w]);
      setMessage("");
    } catch (e) {
      setError(e instanceof Error && e.message ? e.message : "Gagal mengirim, coba lagi");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="mx-auto max-w-xl px-6 py-20">
      <SectionTitle eyebrow="Doa & Ucapan" title="Buku Tamu" />
      <Reveal className="space-y-4">
        <input className={field} placeholder="Nama Anda" value={name} maxLength={60} onChange={(e) => setName(e.target.value)} />
        <textarea className={`${field} min-h-28`} placeholder="Tulis doa dan ucapan untuk kami..." value={message} maxLength={300} onChange={(e) => setMessage(e.target.value)} />
        <input className="hidden" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} aria-hidden />
        {error && <p className="text-sm text-red-700">{error}</p>}
        <button onClick={submit} disabled={loading}
          className="w-full rounded-full bg-maroon py-3 text-sm font-medium text-cream transition hover:bg-maroon-dark disabled:opacity-60">
          {loading ? "Mengirim..." : "Kirim Ucapan"}
        </button>
      </Reveal>

      <div className="mt-10 max-h-96 space-y-3 overflow-y-auto pr-1">
        {loaded && wishes.length === 0 && <p className="text-center text-sm text-maroon-dark/60">Jadilah yang pertama mengirim ucapan.</p>}
        {wishes.map((w, i) => (
          <div key={i} className="rounded-xl border border-gold/40 bg-white/60 px-5 py-4">
            <p className="font-serif text-lg font-semibold text-maroon">{w.name}</p>
            <p className="mt-1 whitespace-pre-line break-words text-sm leading-relaxed text-maroon-dark/80">{w.message}</p>
            {w.created_at && <p className="mt-2 text-[11px] text-maroon-dark/50">{new Date(w.created_at).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })}</p>}
          </div>
        ))}
      </div>
    </section>
  );
}
