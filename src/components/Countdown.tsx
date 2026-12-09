"use client";

import { CalendarPlus } from "lucide-react";
import { googleCalendarUrl } from "@/lib/ics";
import { useEffect, useState } from "react";
import { wedding } from "@/config/wedding";
import { Reveal, SectionTitle } from "./Reveal";

const btn = "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition";

const calc = () => {
  const diff = Math.max(0, new Date(wedding.date).getTime() - Date.now());
  return {
    Hari: Math.floor(diff / 86_400_000),
    Jam: Math.floor(diff / 3_600_000) % 24,
    Menit: Math.floor(diff / 60_000) % 60,
    Detik: Math.floor(diff / 1000) % 60,
  };
};

export default function Countdown() {
  const [t, setT] = useState<ReturnType<typeof calc> | null>(null); // null saat SSR agar tidak hydration mismatch

    useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setT(calc());
    const id = setInterval(() => setT(calc()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="mx-auto max-w-3xl px-6 py-20 flex flex-col">
      <SectionTitle eyebrow="Menuju Hari Bahagia" title="Hitung Mundur" />
      <Reveal className="grid grid-cols-4 gap-3">
        {Object.entries(t ?? { Hari: 0, Jam: 0, Menit: 0, Detik: 0 }).map(([label, v]) => (
          <div key={label} className="rounded-xl bg-maroon py-5 text-center text-cream shadow-md">
            <div className="font-serif text-4xl font-semibold tabular-nums">{t ? String(v).padStart(2, "0") : "--"}</div>
            <div className="mt-1 text-[11px] uppercase tracking-widest text-gold">{label}</div>
          </div>
        ))}
      </Reveal>
      <a href={googleCalendarUrl()} target="_blank" rel="noopener noreferrer" className={`${btn} border border-maroon text-maroon hover:bg-maroon hover:text-cream mt-6`}>
        <CalendarPlus size={16} /> Google Calendar
      </a>
    </section>
  );
}
