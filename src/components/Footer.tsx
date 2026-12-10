"use client";

import { Share2 } from "lucide-react";
import { coupleTitle, wedding } from "@/config/wedding";

export default function Footer() {
  const share = async () => {
    // Bagikan link dasar (tanpa ?to=) agar tidak membawa nama tamu lain
    const url = window.location.origin;
    const text = `Assalamu'alaikum Wr. Wb.\n\nKami mengundang Anda di pernikahan ${coupleTitle}\n${wedding.dateLabel}\n${wedding.venue.name}`;

    if (navigator.share) {
      try {
        await navigator.share({ title: `Undangan ${coupleTitle}`, text, url });
        return;
      } catch (e) {
        if ((e as Error).name === "AbortError") return; // tamu menutup menu bagikan
      }
    }
    window.open(`https://wa.me/?text=${encodeURIComponent(`${text}\n\nBuka undangan:\n${url}`)}`, "_blank", "noopener,noreferrer");
  };

  return (
    <footer className="bg-maroon px-6 py-16 text-center text-cream">
      <p className="mx-auto max-w-md text-sm leading-relaxed text-maroon-soft/90">
        Merupakan kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu.
      </p>
      <h2 className="mt-6 font-script text-6xl font-normal">{coupleTitle}</h2>
      <button onClick={share}
        className="mt-8 inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-medium text-maroon-dark transition hover:brightness-110">
        <Share2 size={16} /> Bagikan Undangan
      </button>
    </footer>
  );
}