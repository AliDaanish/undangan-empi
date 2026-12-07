"use client";

import { Share2 } from "lucide-react";
import { coupleTitle, wedding } from "@/config/wedding";

export default function Footer() {
  const share = () => {
    // Bagikan link dasar (tanpa ?to=) agar tidak membawa nama tamu lain
    const text =
      `Assalamu'alaikum Wr. Wb.\n\nKami mengundang Anda di pernikahan *${coupleTitle}*\n` +
      `${wedding.dateLabel}\n${wedding.venue.name}\n\nBuka undangan:\n${window.location.origin}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
  };

  return (
    <footer className="bg-maroon px-6 py-16 text-center text-cream">
      <p className="mx-auto max-w-md text-sm leading-relaxed text-maroon-soft/90">
        Merupakan kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu.
      </p>
      <h2 className="mt-6 font-serif text-5xl font-semibold">{coupleTitle}</h2>
      <button onClick={share}
        className="mt-8 inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-medium text-maroon-dark transition hover:brightness-110">
        <Share2 size={16} /> Bagikan via WhatsApp
      </button>
    </footer>
  );
}
