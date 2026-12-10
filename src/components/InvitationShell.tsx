"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence } from "framer-motion";
import Cover from "./Cover";
import MusicPlayer from "./MusicPlayer";
import { OpenContext } from "./OpenContext";
import { wedding } from "@/config/wedding";

export default function InvitationShell({ guestName, children }: { guestName: string; children: React.ReactNode }) {
  const [opened, setOpened] = useState(false);
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  // Kunci scroll selama cover masih tampil
  useEffect(() => {
    document.body.style.overflow = opened ? "" : "hidden";
    return () => { document.body.style.overflow = ""; };
  }, [opened]);

  const handleOpen = () => {
    setOpened(true);
    // Dipanggil langsung dari klik user, jadi tidak diblokir autoplay policy
    audioRef.current?.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
    window.scrollTo({ top: 0 });
  };

  const toggleMusic = () => {
    const a = audioRef.current;
    if (!a) return;
    if (a.paused) { a.play().then(() => setPlaying(true)).catch(() => {}); }
    else { a.pause(); setPlaying(false); }
  };

  return (
    <OpenContext.Provider value={opened}>
      <div className="min-h-screen bg-maroon-dark">
        <audio ref={audioRef} src={wedding.music} loop preload="auto" />
        <AnimatePresence>{!opened && <Cover guestName={guestName} onOpen={handleOpen} />}</AnimatePresence>
        <main className="mx-auto min-h-screen w-full max-w-[430px] overflow-x-hidden bg-cream shadow-2xl">{children}</main>
        {opened && <MusicPlayer playing={playing} onToggle={toggleMusic} />}
      </div>
    </OpenContext.Provider>
  );
}