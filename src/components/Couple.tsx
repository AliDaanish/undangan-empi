import Image from "next/image";
import { wedding } from "@/config/wedding";
import { Reveal, SectionTitle } from "./Reveal";

function Person({ p, delay }: { p: typeof wedding.groom; delay: number }) {
  return (
    <Reveal delay={delay} className="text-center">
      <div className="relative bg-[url('/bot.svg')] bg-[length:400px] bg-bottom bg-no-repeat fixed mx-auto h-44 w-44 overflow-hidden rounded-2xl ring-4 ring-gold/70">
        <Image src={p.photo} alt={p.fullName} fill sizes="176px" className="object-cover" />
      </div>
      <h3 className="mt-5 font-script text-4xl font-normal text-maroon">{p.fullName}</h3>
      <p className="mt-1 text-sm text-maroon-dark/70">{p.parents}</p>
    </Reveal>
  );
}

export default function Couple() {
  return (
    <section className="bg-[url('/cop1.svg')] bg-no-repeat bg-cover border border-gold/50 mx-4 my-8 rounded-2xl py-20">
      <SectionTitle eyebrow="Mohon Doa & Restu" title="Kami yang Berbahagia" />
      <div className="grid gap-12">
        <Person p={wedding.bride} delay={0.15} />
        <Person p={wedding.groom} delay={0} />
      </div>
    </section>
  );
}
