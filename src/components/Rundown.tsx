import { wedding } from "@/config/wedding";
import { Reveal } from "./Reveal";

export default function Rundown() {
  return (
    <section className="bg-[url('/bot.svg')] bg-[length:] bg-bottom bg-no-repeat bg-maroon px-6 py-20 text-cream">
      <div className="mx-auto max-w-xl">
        <Reveal className="mb-12 text-center">
          <div className="mx-auto mb-6 h-px w-16 bg-gold" />
          <p className="font-serif text-xl leading-relaxed text-maroon-soft">
            Dengan memohon doa dan ridha Allah SWT, kami mengundang Bapak/Ibu/Saudara/i, untuk menghadiri acara pernikahan kami pada:
          </p>
          <div className="mx-auto mt-6 h-px w-16 bg-gold" />
          <p className="mt-6 text-sm font-medium uppercase tracking-[0.25em] text-gold">{wedding.dateLabel}</p>
        </Reveal>

        <div className="space-y-4">
          {wedding.rundown.map((r) => (
            <Reveal key={r.time} className="flex flex-col items-center gap-1 rounded-xl border border-gold/40 px-5 py-4">
              <span className="font-serif text-2xl font-semibold text-gold">{r.time}</span>
              <div>
                <p className="font-medium">{r.title}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}