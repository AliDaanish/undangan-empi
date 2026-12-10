import { coupleTitle, wedding } from "@/config/wedding";
import Image from "next/image";
import { Reveal } from "./Reveal";

export default function Hero() {
  return (
    <section className="flex min-h-screen flex-col items-center justify-center overflow-hidden bg-maroon px-6 text-center text-cream">
  <Reveal delay={0.3}>
    {/* Outer wrapper: positioning reference, sized to the photo, no overflow-hidden */}
    <div className="relative mx-auto mb-16 h-72 w-44">
      {/* Photo: keeps overflow-hidden + ring */}
      <div className="relative h-full w-full overflow-hidden rounded-full ring-4 ring-gold/70">
        <Image
          src={wedding.gallery[0]}
          alt={wedding.bride.fullName}
          fill
          sizes="176px"
          className="object-cover"
        />
      </div>

      {/* Flower: sibling of the photo, child of the wrapper */}
      <Image
        src="/at1.svg"
        alt=""
        width={300}
        height={300}
        className="pointer-events-none absolute bottom-0 left-1/2 z-10 h-auto w-[300px] max-w-none -translate-x-1/2 translate-y-1/2"
      />
    </div>
  </Reveal>

  <p className="mt-8 text-xs uppercase tracking-[0.3em] text-gold">The Wedding of</p>
  <h1 className="mt-4 font-script text-7xl font-normal">{coupleTitle}</h1>
  <p className="mt-6 text-sm tracking-widest">{wedding.dateLabel}</p>
</section>
  );
}
