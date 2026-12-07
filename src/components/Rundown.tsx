import { wedding } from "@/config/wedding";
import { Reveal, SectionTitle } from "./Reveal";

export default function Rundown() {
  return (
    <section className="bg-maroon px-6 py-20 text-cream">
      <div className="mx-auto max-w-xl">
        <Reveal className="mb-10 text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-gold">Rundown</p>
          <h2 className="mt-2 font-serif text-4xl font-semibold">Susunan Acara</h2>
          <div className="mx-auto mt-4 h-px w-16 bg-gold" />
          <p className="mt-4 text-sm">{wedding.dateLabel}</p>
        </Reveal>
        <div className="space-y-4">
          {wedding.rundown.map((r) => (
            <Reveal key={r.time} className="flex items-center gap-5 rounded-xl border border-gold/40 px-5 py-4">
              <span className="font-serif text-2xl font-semibold text-gold">{r.time}</span>
              <div>
                <p className="font-medium">{r.title}</p>
                <p className="text-xs text-maroon-soft/80">{r.note}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
