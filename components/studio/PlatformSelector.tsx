"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { platforms } from "@/lib/data/platforms";
import { useStudioStore } from "@/store/studioStore";

export function PlatformSelector() {
  const platform = useStudioStore((s) => s.platform);
  const setPlatform = useStudioStore((s) => s.setPlatform);

  return (
    <div className="grid grid-cols-3 gap-2.5" role="radiogroup" aria-label="Platform">
      {platforms.map((p) => {
        const active = platform === p.id;
        return (
          <motion.button
            key={p.id}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => setPlatform(p.id)}
            whileTap={{ scale: 0.97 }}
            className={cn(
              "focus-aura flex flex-col items-center gap-2 rounded-md border p-3 transition-colors duration-base",
              active
                ? "border-gold bg-gold/5"
                : "border-hairline hover:border-gold/40 hover:bg-card",
            )}
          >
            {/* aspect-ratio preview */}
            <span
              className={cn(
                "relative h-12 w-7 overflow-hidden rounded-sm ring-1",
                active ? "ring-gold" : "ring-hairline",
              )}
            >
              <span className="absolute inset-0 bg-gradient-flux opacity-70" />
              <span className="absolute inset-x-0 bottom-0 h-1/3 bg-bg/60" />
            </span>
            <span className="text-center">
              <span className="block font-body text-xs font-medium text-text-primary">
                {p.name}
              </span>
              <span className="block font-mono text-[9px] uppercase tracking-wider text-text-muted">
                {p.handle} · {p.aspect}
              </span>
            </span>
          </motion.button>
        );
      })}
    </div>
  );
}
