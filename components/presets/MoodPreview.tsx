"use client";

import { motion } from "framer-motion";
import type { PresetConfig } from "@/lib/presets";

/**
 * A self-playing "mood loop" stand-in for a real preview clip.
 * Continuously drifts a graded gradient + light bloom; `active` (hover)
 * intensifies the motion and adds a sweeping light leak.
 */
export function MoodPreview({
  preset,
  active,
}: {
  preset: PresetConfig;
  active: boolean;
}) {
  const isVHS = preset.id === "vhs-memory";

  return (
    <div
      className="absolute inset-0 overflow-hidden"
      style={{ filter: preset.colorGrade.css }}
    >
      {/* base graded gradient with slow Ken-Burns drift */}
      <motion.div
        className="absolute inset-[-15%]"
        style={{ background: preset.thumbnailGradient }}
        animate={{
          scale: active ? [1.1, 1.18, 1.1] : [1.05, 1.1, 1.05],
          x: active ? ["-2%", "2%", "-2%"] : ["-1%", "1%", "-1%"],
          y: ["-1%", "1.5%", "-1%"],
        }}
        transition={{
          duration: 9 / preset.motionLanguage.speed,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* drifting light bloom */}
      <motion.div
        className="absolute h-2/3 w-2/3 rounded-full blur-3xl"
        style={{
          background: `radial-gradient(circle, ${preset.palette[0]}88 0%, transparent 70%)`,
        }}
        animate={{
          x: ["-20%", "60%", "-20%"],
          y: ["10%", "50%", "10%"],
          opacity: active ? [0.7, 1, 0.7] : [0.4, 0.6, 0.4],
        }}
        transition={{
          duration: 12 / preset.motionLanguage.speed,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* sweeping light leak on hover */}
      <motion.div
        className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/25 to-transparent"
        initial={{ x: "-150%" }}
        animate={active ? { x: ["-150%", "350%"] } : { x: "-150%" }}
        transition={{
          duration: 1.6,
          repeat: active ? Infinity : 0,
          repeatDelay: 1.2,
          ease: "easeInOut",
        }}
      />

      {/* VHS scanlines */}
      {isVHS && (
        <div
          className="absolute inset-0 opacity-40 mix-blend-overlay"
          style={{
            backgroundImage:
              "repeating-linear-gradient(0deg, rgba(0,0,0,0.5) 0px, rgba(0,0,0,0.5) 1px, transparent 2px, transparent 4px)",
          }}
        />
      )}

      {/* grain */}
      <div className="grain-overlay absolute inset-0 opacity-[0.06]" />

      {/* vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(70%_60%_at_50%_45%,transparent_40%,rgba(8,8,8,0.6)_100%)]" />
    </div>
  );
}
