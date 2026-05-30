"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { PresetConfig } from "@/lib/presets";
import { MoodPreview } from "./MoodPreview";
import { CheckIcon, SoundsIcon } from "@/components/ui/icons";

export function PresetCard({
  preset,
  active,
  onApply,
  index,
}: {
  preset: PresetConfig;
  active: boolean;
  onApply: (preset: PresetConfig) => void;
  index: number;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.05, 0.4) }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-lg ring-1 transition-shadow duration-base",
        active
          ? "ring-2 ring-gold shadow-glow"
          : "ring-hairline hover:shadow-card",
      )}
    >
      {/* preview stage */}
      <div className="relative aspect-[4/5] overflow-hidden">
        <MoodPreview preset={preset} active={hovered} />

        {/* live status chip */}
        <div className="absolute left-3 top-3 flex items-center gap-1.5 rounded-pill bg-bg/55 px-2.5 py-1 backdrop-blur-md">
          <motion.span
            className="h-1.5 w-1.5 rounded-pill bg-success"
            animate={{ opacity: [1, 0.3, 1] }}
            transition={{ duration: 1.6, repeat: Infinity }}
          />
          <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-text-secondary">
            {hovered ? "Playing" : "Preview"}
          </span>
        </div>

        {active && (
          <div className="absolute right-3 top-3 flex items-center gap-1 rounded-pill bg-gold px-2.5 py-1">
            <CheckIcon className="h-3 w-3 text-bg" />
            <span className="font-mono text-[9px] uppercase tracking-wider text-bg">
              Applied
            </span>
          </div>
        )}

        {/* typography sample overlaid on the preview */}
        <div className="absolute inset-x-0 bottom-0 p-4">
          <p
            className="leading-none text-text-primary drop-shadow-lg"
            style={{
              fontFamily: preset.typography.font,
              fontSize: "2rem",
              fontStyle: preset.typography.style.toLowerCase().includes("italic")
                ? "italic"
                : "normal",
              color: preset.palette[0],
              textTransform: preset.typography.style.toLowerCase().includes("caps")
                ? "uppercase"
                : "none",
              letterSpacing: preset.typography.font.includes("mono") ? "0.05em" : "0.01em",
            }}
          >
            {preset.name}
          </p>
          <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-text-secondary">
            {preset.typography.fontLabel} · {preset.typography.animation}
          </p>
        </div>
      </div>

      {/* meta */}
      <div className="flex flex-1 flex-col bg-card p-4">
        <p className="font-body text-sm leading-relaxed text-text-secondary">
          {preset.description}
        </p>

        {/* palette */}
        <div className="mt-4 flex items-center gap-2">
          {preset.palette.map((c) => (
            <span
              key={c}
              className="h-5 w-5 rounded-pill ring-1 ring-hairline"
              style={{ backgroundColor: c }}
              title={c}
            />
          ))}
          <span className="ml-auto flex items-center gap-1.5 text-text-muted">
            <SoundsIcon className="h-3.5 w-3.5" />
            <span className="font-mono text-[10px] uppercase tracking-wider">
              {preset.soundProfile.sfxLabel}
            </span>
          </span>
        </div>

        {/* transitions */}
        <div className="mt-3 flex flex-wrap gap-1.5">
          {preset.transitions.map((t) => (
            <span
              key={t}
              className="rounded-pill border border-hairline px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-text-muted"
            >
              {t}
            </span>
          ))}
        </div>

        <button
          type="button"
          onClick={() => onApply(preset)}
          className={cn(
            "focus-aura mt-4 w-full rounded-pill py-2.5 font-body text-sm font-semibold transition-transform duration-base active:scale-[0.98]",
            active
              ? "bg-gold/15 text-gold"
              : "bg-gradient-aura text-bg hover:scale-[1.02]",
          )}
        >
          {active ? "Applied to project" : "Apply preset"}
        </button>
      </div>
    </motion.article>
  );
}
