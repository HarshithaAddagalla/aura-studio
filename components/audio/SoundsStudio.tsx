"use client";

import { motion } from "framer-motion";
import { GlassPanel } from "@/components/ui/GlassCard";
import { AudioMixer } from "./AudioMixer";

export function SoundsStudio() {
  return (
    <div className="relative mx-auto max-w-6xl px-6 py-12 sm:py-16">
      <header className="mb-10 text-center">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-mono text-xs uppercase tracking-[0.45em] text-gold"
        >
          Audio Engine
        </motion.span>
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08 }}
          className="mx-auto mt-4 max-w-2xl font-display text-5xl font-light text-text-primary sm:text-6xl"
        >
          Score your <span className="text-gradient-flux">story</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.16 }}
          className="mx-auto mt-4 max-w-xl font-body text-base leading-relaxed text-text-secondary"
        >
          A Howler-powered mixer with four lanes and a procedurally-synthesized
          effects library. Click a sound to preview it, or drag it onto a lane.
        </motion.p>
      </header>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.24 }}
      >
        <GlassPanel className="overflow-hidden">
          <AudioMixer />
        </GlassPanel>
      </motion.div>
    </div>
  );
}
