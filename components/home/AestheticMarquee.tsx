"use client";

import { motion } from "framer-motion";

const aesthetics = [
  "Old Money",
  "Dreamcore",
  "Dark Feminine",
  "Film Diary",
  "Luxury Creator",
  "VHS Memory",
  "Cinematic Documentary",
  "Anime Edit",
  "Retro Luxury",
  "Nostalgic Storytelling",
];

export function AestheticMarquee() {
  const row = [...aesthetics, ...aesthetics];
  return (
    <section
      aria-label="Available aesthetics"
      className="relative overflow-hidden border-y border-hairline bg-surface/40 py-8"
    >
      {/* edge fades */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-32 bg-gradient-to-r from-bg to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-32 bg-gradient-to-l from-bg to-transparent" />

      <motion.div
        className="flex w-max items-center gap-12 whitespace-nowrap"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ repeat: Infinity, ease: "linear", duration: 32 }}
      >
        {row.map((name, i) => (
          <span key={`${name}-${i}`} className="flex items-center gap-12">
            <span className="font-display text-3xl font-light text-text-secondary transition-colors duration-base hover:text-gold">
              {name}
            </span>
            <span className="h-1.5 w-1.5 rounded-pill bg-gold/50" aria-hidden />
          </span>
        ))}
      </motion.div>
    </section>
  );
}
