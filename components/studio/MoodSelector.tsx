"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { moods } from "@/lib/data/moods";
import { useStudioStore } from "@/store/studioStore";

export function MoodSelector() {
  const mood = useStudioStore((s) => s.mood);
  const setMood = useStudioStore((s) => s.setMood);

  return (
    <div className="grid grid-cols-2 gap-2.5" role="radiogroup" aria-label="Mood">
      {moods.map((m) => {
        const active = mood === m.id;
        return (
          <motion.button
            key={m.id}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => setMood(m.id)}
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.97 }}
            className={cn(
              "focus-aura relative aspect-[16/10] overflow-hidden rounded-md text-left ring-1 transition-shadow duration-base",
              active ? "ring-2 ring-gold shadow-glow" : "ring-hairline hover:ring-gold/40",
            )}
          >
            <span
              className="absolute inset-0 transition-transform duration-700 ease-aura-out hover:scale-110"
              style={{ background: m.gradient }}
            />
            <span className="absolute inset-0 bg-gradient-to-t from-bg/85 via-bg/10 to-transparent" />
            <span className="absolute inset-x-0 bottom-0 p-3">
              <span className="block font-display text-lg leading-none text-text-primary">
                {m.name}
              </span>
              <span className="mt-1 block font-body text-[11px] text-text-secondary">
                {m.tagline}
              </span>
            </span>
            {active && (
              <motion.span
                layoutId="mood-check"
                className="absolute right-2 top-2 h-2.5 w-2.5 rounded-pill bg-gold shadow-glow"
              />
            )}
          </motion.button>
        );
      })}
    </div>
  );
}
