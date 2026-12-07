"use client";

import { useState } from "react";
import Image from "next/image";
import { Check, Copy } from "lucide-react";
import { wedding } from "@/config/wedding";

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const el = document.createElement("textarea");
    el.value = text;
    document.body.appendChild(el);
    el.select();
    document.execCommand("copy");
    el.remove();
  }
}

export default function Gift() {
  const { gift } = wedding;
  const [copied, setCopied] = useState<string | null>(null);

  const handleCopy = async (number: string) => {
    await copyText(number);
    setCopied(number);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div className="mt-5 space-y-3 text-left">
      {gift.accounts.map((a) => (
        <div key={a.number} className="flex items-center justify-between gap-3 rounded-xl border border-gold/50 bg-white px-4 py-3">
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-widest text-gold">{a.bank}</p>
            <p className="font-serif text-xl font-semibold tabular-nums text-maroon">{a.number}</p>
            <p className="truncate text-xs text-maroon-dark/70">a.n. {a.holder}</p>
          </div>
          <button onClick={() => handleCopy(a.number)}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-maroon px-4 py-2 text-xs font-medium text-cream transition hover:bg-maroon-dark">
            {copied === a.number ? <><Check size={14} /> Tersalin</> : <><Copy size={14} /> Salin</>}
          </button>
        </div>
      ))}

      {gift.qris && (
        <div className="pt-2 text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-gold">QRIS</p>
          <div className="relative mx-auto mt-3 h-56 w-56 overflow-hidden rounded-xl border border-gold/50 bg-white">
            <Image src={gift.qris} alt="QRIS tanda kasih" fill sizes="224px" className="object-contain p-2" />
          </div>
          <p className="mt-3 text-xs text-maroon-dark/60">
            Screenshot gambar ini, lalu pilih scan dari galeri di aplikasi pembayaran Anda.
          </p>
        </div>
      )}
    </div>
  );
}