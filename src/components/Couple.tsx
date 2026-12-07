import Image from "next/image";
import { wedding } from "@/config/wedding";
import { Reveal, SectionTitle } from "./Reveal";

function Person({ p, delay }: { p: typeof wedding.groom; delay: number }) {
  return (
    <Reveal delay={delay} className="text-center">
      <div className="relative mx-auto h-44 w-44 overflow-hidden rounded-full ring-4 ring-gold/70">
        <Image src={p.photo} alt={p.fullName} fill sizes="176px" className="object-cover" />
      </div>
      <h3 className="mt-5 font-serif text-3xl font-semibold text-maroon">{p.fullName}</h3>
      <p className="mt-1 text-sm text-maroon-dark/70">{p.parents}</p>
    </Reveal>
  );
}

export default function Couple() {
  return (
    <section className="mx-auto max-w-3xl px-6 py-20">
      <SectionTitle eyebrow="Mempelai" title="Kami yang Berbahagia" />
      <div className="grid gap-12 sm:grid-cols-2">
        <Person p={wedding.groom} delay={0} />
        <Person p={wedding.bride} delay={0.15} />
      </div>
    </section>
  );
}
