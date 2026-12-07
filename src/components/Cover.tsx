"use client";

import { motion } from "framer-motion";
import { MailOpen } from "lucide-react";
import { coupleTitle, wedding } from "@/config/wedding";

export default function Cover({ guestName, onOpen }: { guestName: string; onOpen: () => void }) {
  return (
    <motion.div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-maroon px-6 text-center text-cream"
      exit={{ y: "-100%" }}
      transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
    >
      <div className="pointer-events-none absolute inset-4 border border-gold/50" />
      <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
        className="text-xs uppercase tracking-[0.3em] text-gold">
        Undangan Pernikahan
      </motion.p>
      <motion.h1 initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
        className="mt-5 font-serif text-6xl font-semibold leading-tight sm:text-7xl">
        {coupleTitle}
      </motion.h1>
      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="mt-4 text-sm tracking-widest">
        {wedding.dateLabel}
      </motion.p>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }} className="mt-12">
        <p className="text-xs text-maroon-soft/80">Kepada Yth.</p>
        <p className="mt-1 font-serif text-3xl">{guestName}</p>
      </motion.div>

      <motion.button
        initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1 }}
        whileTap={{ scale: 0.96 }} onClick={onOpen}
        className="mt-10 inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3 text-sm font-medium text-maroon-dark shadow-lg transition hover:brightness-110"
      >
        <MailOpen size={18} /> Buka Undangan
      </motion.button>
    </motion.div>
  );
}
