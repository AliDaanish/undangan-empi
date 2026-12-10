"use client";

import { motion } from "framer-motion";
import { MailOpen } from "lucide-react";
import { coupleTitle, wedding } from "@/config/wedding";
import Image from "next/image";

export default function Cover({ guestName, onOpen }: { guestName: string; onOpen: () => void }) {
  return (
    <motion.div
    className="bg-[url('/bg1.svg')] bg-[length:400px] bg-bottom-left bg-no-repeat fixed inset-0 mx-auto max-w-[430px] z-50 flex flex-col items-center justify-start pt-42 bg-maroon px-4 text-center text-cream"
    exit={{ y: "-100%" }}
    transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
    >
      <div className="pointer-events-none absolute inset-4 border border-gold/50" />
      <Image
        src="/wayang.svg"
        alt="Decoration"
        width={100}
        height={100}
        className="flex w-22 justify-center"
      />
      
      <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
        className="text-xs uppercase tracking-[0.3em] text-gold">
        The Wedding of
      </motion.p>
      <motion.h1 initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
        className="mt-5 font-script text-7xl font-normal leading-tight">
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
        className="mt-10 inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3 text-sm font-medium text-maroon-dark shadow-lg transition hover:brightness-110 transition duration-300 animate-pulse"
      >
        <MailOpen size={18} /> Buka Undangan
      </motion.button>
    </motion.div>
  );
}
