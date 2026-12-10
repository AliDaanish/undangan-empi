import { coupleTitle, wedding } from "@/config/wedding";
import Image from "next/image";
import { Reveal } from "./Reveal";

export default function Hero() {
  return (
    <section className="flex min-h-screen flex-col items-center justify-center bg-maroon px-6 text-center text-cream">
      <Reveal delay={0.3}>
        <div className="relative mx-auto h-72 w-44 mb-12 overflow-hidden rounded-t-full rounded-b-full ring-4 ring-gold/70">
          <Image
            src={wedding.gallery[0]}
            alt={wedding.bride.fullName}
            fill
            sizes="176px"
            className="object-cover"
          />
        </div>
      </Reveal>
      <Reveal delay={0.5}>
        <Image
          src="/at1.svg"
          alt="Decoration"
          width={300}
          height={300}
          className="absolute bottom-62 left-1/8 lg:bottom-70 lg:left-200"
        />
      </Reveal>
      <p className="text-xs uppercase tracking-[0.3em] mt-8 text-gold">The Wedding of</p>
      <h1 className="mt-4 font-script text-7xl font-normal ">{coupleTitle}</h1>
      <p className="mt-6 text-sm tracking-widest">{wedding.dateLabel}</p>
    </section>
  );
}
