"use client";

import { Music, VolumeX } from "lucide-react";

export default function MusicPlayer({ playing, onToggle }: { playing: boolean; onToggle: () => void }) {
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-5 z-40 mx-auto flex max-w-[430px] justify-end px-5">
      <button
        onClick={onToggle}
        aria-label={playing ? "Matikan musik" : "Putar musik"}
        className="pointer-events-auto flex h-12 w-12 items-center justify-center rounded-full bg-maroon text-gold shadow-lg ring-2 ring-gold/60 transition hover:bg-maroon-dark"
      >
        {playing ? <Music size={20} className="animate-spin [animation-duration:4s]" /> : <VolumeX size={20} />}
      </button>
    </div>
  );
}