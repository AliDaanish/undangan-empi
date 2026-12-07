import { wedding } from "@/config/wedding";
import { Reveal, SectionTitle } from "./Reveal";

export default function LoveStory() {
  return (
    <section className="bg-maroon-soft px-6 py-20">
      <div className="mx-auto max-w-xl">
        <SectionTitle eyebrow="Love Story" title="Kisah Kami" />
        <ol className="relative border-l border-gold/60 pl-8">
          {wedding.story.map((s) => (
            <Reveal key={s.year} className="relative mb-10 last:mb-0">
              <span className="absolute -left-[39px] top-1 h-3 w-3 rounded-full bg-maroon ring-4 ring-maroon-soft" />
              <p className="text-sm font-medium text-gold">{s.year}</p>
              <h3 className="font-serif text-2xl font-semibold text-maroon">{s.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-maroon-dark/80">{s.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
