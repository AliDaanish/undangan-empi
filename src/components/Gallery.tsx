"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { wedding } from "@/config/wedding";
import { SectionTitle } from "./Reveal";
import { Reveal } from "./Reveal";

export default function Gallery() {
  const [active, setActive] = useState<string | null>(null);

  return (
    <section className=" mx-auto max-w-3xl px-6 py-20 ">
      <SectionTitle eyebrow="Galeri" title="Momen Kami" />
            <div className="grid grid-cols-2 gap-3">
        {wedding.gallery.map((src, i) => (
          <Reveal key={src} delay={(i % 2) * 0.1}
            className={`overflow-hidden rounded-lg ${i % 3 === 0 ? "row-span-2 aspect-[3/4]" : "aspect-square"}`}>
            <button onClick={() => setActive(src)} className="relative block h-full w-full">
              <Image src={src} alt={`Foto ${i + 1}`} fill sizes="215px" className="object-cover transition duration-500 hover:scale-105" />
            </button>
          </Reveal>
        ))}
      </div>

      <AnimatePresence>
        {active && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setActive(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-maroon-dark/90 p-4">
            <button aria-label="Tutup" className="absolute right-4 top-4 text-cream"><X size={28} /></button>
            <div className="relative h-[80vh] w-full max-w-md">
              <Image src={active} alt="Foto" fill sizes="448px" className="object-contain" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
