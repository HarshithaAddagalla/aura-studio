"use client";

import { motion } from "framer-motion";
import { durationOptions } from "@/lib/data/platforms";
import { useStudioStore } from "@/store/studioStore";
import { cn } from "@/lib/utils";

export function DurationSlider() {
  const duration = useStudioStore((s) => s.durationSeconds);
  const setDuration = useStudioStore((s) => s.setDuration);
  const activeIndex = durationOptions.indexOf(duration);

  return (
    <div>
      <div className="relative flex items-center justify-between rounded-pill border border-hairline bg-card p-1">
        {/* sliding indicator */}
        <motion.span
          className="absolute top-1 bottom-1 rounded-pill bg-gradient-aura"
          initial={false}
          animate={{
            left: `calc(${(activeIndex / durationOptions.length) * 100}% + 4px)`,
            width: `calc(${100 / durationOptions.length}% - 8px)`,
          }}
          transition={{ type: "spring", stiffness: 360, damping: 30 }}
        />
        {durationOptions.map((opt) => {
          const active = opt === duration;
          return (
            <button
              key={opt}
              type="button"
              onClick={() => setDuration(opt)}
              aria-pressed={active}
              className={cn(
                "focus-aura relative z-10 flex-1 rounded-pill py-2 font-mono text-xs font-semibold transition-colors duration-base",
                active ? "text-bg" : "text-text-secondary hover:text-text-primary",
              )}
            >
              {opt}s
            </button>
          );
        })}
      </div>
      <p className="mt-2 text-center font-body text-[11px] text-text-muted">
        {duration <= 15
          ? "Punchy — one hook, one payoff"
          : duration <= 30
            ? "The sweet spot for retention"
            : duration <= 60
              ? "Room for a 3-act micro-story"
              : "Long-form — earn every second"}
      </p>
    </div>
  );
}
