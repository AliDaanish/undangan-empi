import { coupleTitle, wedding } from "@/config/wedding";

export default function Hero() {
  return (
    <section className="flex min-h-screen flex-col items-center justify-center bg-maroon px-6 text-center text-cream">
      <p className="text-xs uppercase tracking-[0.3em] text-gold">The Wedding of</p>
      <h1 className="mt-4 font-serif text-6xl font-semibold sm:text-7xl">{coupleTitle}</h1>
      <p className="mt-6 text-sm tracking-widest">{wedding.dateLabel}</p>
    </section>
  );
}
