"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { coupleTitle, wedding } from "@/config/wedding";

type Rsvp = { id: number; name: string; status: "hadir" | "tidak" | "ragu"; attendees: number; created_at: string };
type Wish = { id: number; name: string; message: string; approved: boolean; created_at: string };
type Tab = "rsvp" | "wishes" | "links";

const card = "rounded-xl border border-gold/40 bg-white p-4";
const btn = "rounded-full px-4 py-1.5 text-xs font-medium transition";
const fmt = (d: string) => new Date(d).toLocaleString("id-ID", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });

async function copy(text: string) {
  try { await navigator.clipboard.writeText(text); } catch {}
}

export default function AdminPage() {
  const [authed, setAuthed] = useState<boolean | null>(null);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [rsvps, setRsvps] = useState<Rsvp[]>([]);
  const [wishes, setWishes] = useState<Wish[]>([]);
  const [tab, setTab] = useState<Tab>("rsvp");
  const [names, setNames] = useState("");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const load = useCallback(async () => {
    const res = await fetch("/api/admin/data");
    if (res.status === 401) return setAuthed(false);
    const data = await res.json();
    if (data.ok) {
      setRsvps(data.rsvps);
      setWishes(data.wishes);
      setAuthed(true);
    }
  }, []);

   // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => { load(); }, [load]);

  const login = async () => {
    setError("");
    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    if (!res.ok) return setError("Password salah");
    setPassword("");
    load();
  };

  const logout = async () => {
    await fetch("/api/admin/login", { method: "DELETE" });
    setAuthed(false);
  };

  const toggleWish = async (w: Wish) => {
    const res = await fetch("/api/admin/wishes", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: w.id, approved: !w.approved }),
    });
    if (res.ok) setWishes((all) => all.map((x) => (x.id === w.id ? { ...x, approved: !w.approved } : x)));
  };

  const stats = useMemo(() => {
    const hadir = rsvps.filter((r) => r.status === "hadir");
    return {
      hadir: hadir.length,
      orang: hadir.reduce((n, r) => n + r.attendees, 0),
      tidak: rsvps.filter((r) => r.status === "tidak").length,
    };
  }, [rsvps]);

  const links = useMemo(() => {
    const origin = typeof window === "undefined" ? "" : window.location.origin;
    return names.split("\n").map((n) => n.trim()).filter(Boolean).map((name) => {
      const url = `${origin}/?to=${encodeURIComponent(name.replace(/\s+/g, "-"))}`;
      const text = `Assalamu'alaikum Wr. Wb.\n\nKepada Yth. ${name}\n\nKami mengundang Anda di pernikahan *${coupleTitle}*\n${wedding.dateLabel}\n\nBuka undangan:\n${url}`;
      return { name, url, wa: `https://wa.me/?text=${encodeURIComponent(text)}` };
    });
  }, [names]);

  const flash = (key: string) => { setCopiedKey(key); setTimeout(() => setCopiedKey(null), 1500); };

  if (authed === null) return <p className="p-8 text-center text-sm">Memuat...</p>;

  if (!authed) {
    return (
      <main className="mx-auto flex min-h-screen max-w-xs flex-col justify-center gap-4 px-6">
        <h1 className="text-center font-serif text-3xl font-semibold text-maroon">Admin</h1>
        <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && login()}
          className="rounded-lg border border-gold/50 bg-white px-4 py-3 text-sm outline-none focus:border-maroon" />
        {error && <p className="text-sm text-red-700">{error}</p>}
        <button onClick={login} className="rounded-full bg-maroon py-3 text-sm font-medium text-cream hover:bg-maroon-dark">Masuk</button>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-2xl px-4 py-8">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="font-serif text-3xl font-semibold text-maroon">Dashboard</h1>
        <div className="flex gap-2">
          <button onClick={load} className={`${btn} border border-maroon text-maroon`}>Refresh</button>
          <button onClick={logout} className={`${btn} bg-maroon text-cream`}>Keluar</button>
        </div>
      </div>

      <div className="mb-6 grid grid-cols-3 gap-3 text-center">
        {[["Konfirmasi hadir", stats.hadir], ["Total orang hadir", stats.orang], ["Tidak hadir", stats.tidak]].map(([l, v]) => (
          <div key={l} className={card}>
            <p className="font-serif text-3xl font-semibold text-maroon">{v}</p>
            <p className="text-[11px] text-maroon-dark/70">{l}</p>
          </div>
        ))}
      </div>

      <div className="mb-4 flex gap-2">
        {([["rsvp", `RSVP (${rsvps.length})`], ["wishes", `Ucapan (${wishes.length})`], ["links", "Link Tamu"]] as [Tab, string][]).map(([k, l]) => (
          <button key={k} onClick={() => setTab(k)} className={`${btn} ${tab === k ? "bg-maroon text-cream" : "border border-maroon text-maroon"}`}>{l}</button>
        ))}
      </div>

      {tab === "rsvp" && (
        <div className="space-y-2">
          {rsvps.length === 0 && <p className="text-sm text-maroon-dark/60">Belum ada RSVP.</p>}
          {rsvps.map((r) => (
            <div key={r.id} className={`${card} flex items-center justify-between`}>
              <div>
                <p className="font-medium">{r.name}</p>
                <p className="text-xs text-maroon-dark/60">{fmt(r.created_at)}</p>
              </div>
              <p className={`text-xs font-semibold ${r.status === "hadir" ? "text-green-700" : "text-maroon"}`}>
                {r.status === "hadir" ? `Hadir (${r.attendees})` : r.status === "tidak" ? "Tidak hadir" : "Ragu"}
              </p>
            </div>
          ))}
        </div>
      )}

      {tab === "wishes" && (
        <div className="space-y-2">
          {wishes.length === 0 && <p className="text-sm text-maroon-dark/60">Belum ada ucapan.</p>}
          {wishes.map((w) => (
            <div key={w.id} className={`${card} ${w.approved ? "" : "opacity-50"}`}>
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-medium">{w.name} <span className="text-xs font-normal text-maroon-dark/50">{fmt(w.created_at)}</span></p>
                  <p className="mt-1 whitespace-pre-line break-words text-sm text-maroon-dark/80">{w.message}</p>
                </div>
                <button onClick={() => toggleWish(w)} className={`${btn} shrink-0 border border-maroon text-maroon`}>
                  {w.approved ? "Sembunyikan" : "Tampilkan"}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === "links" && (
        <div>
          <p className="mb-2 text-sm text-maroon-dark/80">Tulis satu nama tamu per baris. Link personal dibuat otomatis.</p>
          <textarea value={names} onChange={(e) => setNames(e.target.value)} placeholder={"Budi Santoso\nSiti Aminah"}
            className="min-h-32 w-full rounded-lg border border-gold/50 bg-white px-4 py-3 text-sm outline-none focus:border-maroon" />
          <div className="mt-4 space-y-2">
            {links.map((l, i) => (
              <div key={i} className={`${card} flex items-center justify-between gap-3`}>
                <div className="min-w-0">
                  <p className="font-medium">{l.name}</p>
                  <p className="truncate text-xs text-maroon-dark/60">{l.url}</p>
                </div>
                <div className="flex shrink-0 gap-2">
                  <button onClick={() => { copy(l.url); flash(l.url); }} className={`${btn} border border-maroon text-maroon`}>
                    {copiedKey === l.url ? "Tersalin" : "Salin"}
                  </button>
                  <a href={l.wa} target="_blank" rel="noopener noreferrer" className={`${btn} bg-maroon text-cream`}>WhatsApp</a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </main>
  );
}
