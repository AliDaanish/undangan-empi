import Gift from "./Gift";
import { Reveal } from "./Reveal";

export default function GiftSection() {
  return (
    <section id="amplop" className="bg-maroon px-6 py-20 text-cream">
      <div className="mx-auto max-w-md text-cream flex flex-col items-center gap-2 text-center">
        <h1 className="text-xs uppercase tracking-[0.3em] text-gold">AMPLOP DIGITAL</h1>
        <p className="mt-2 font-serif text-4xl font-semibold text-cream">Tanda Kasih </p>
        <div className="mx-auto mt-4 h-px w-16 bg-gold" />
        <Reveal>
          <Gift />
        </Reveal>
      </div>
    </section>
  );
}