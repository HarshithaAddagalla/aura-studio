"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Caption, captionStyles } from "./index";
import { CheckIcon } from "@/components/ui/icons";

/**
 * Live, looping gallery of all 9 caption styles. Each tile renders the real
 * caption component over a mood stage; animations replay together on a timer.
 */
export function CaptionStylePicker({
  selected,
  onSelect,
}: {
  selected: string | null;
  onSelect: (id: string) => void;
}) {
  const [replayKey, setReplayKey] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => setReplayKey((k) => k + 1), 3600);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
      {captionStyles.map((style) => {
        const active = selected === style.id;
        return (
          <button
            key={style.id}
            type="button"
            onClick={() => onSelect(style.id)}
            aria-pressed={active}
            className={cn(
              "group relative flex flex-col overflow-hidden rounded-lg text-left ring-1 transition-shadow duration-base focus-aura",
              active ? "ring-2 ring-gold shadow-glow" : "ring-hairline hover:ring-gold/40",
            )}
          >
            {/* stage */}
            <div
              className="relative aspect-[4/5] overflow-hidden bg-gradient-to-br from-card to-bg"
              style={{ containerType: "inline-size" }}
            >
              {/* subtle moving backdrop */}
              <div
                aria-hidden
                className="absolute inset-0 opacity-60"
                style={{
                  background: `radial-gradient(60% 50% at 50% 40%, ${style.swatch}22 0%, transparent 70%)`,
                }}
              />
              <div className="grain-overlay absolute inset-0 opacity-[0.05]" />

              <Caption style={style.id} text={style.sample} replayKey={replayKey} />

              {active && (
                <span className="absolute right-2 top-2 grid h-6 w-6 place-items-center rounded-pill bg-gold">
                  <CheckIcon className="h-3.5 w-3.5 text-bg" />
                </span>
              )}
            </div>

            {/* label */}
            <div className="flex items-center justify-between gap-2 border-t border-hairline bg-card px-3 py-2.5">
              <div className="min-w-0">
                <p className="truncate font-body text-sm font-medium text-text-primary">
                  {style.label}
                </p>
                <p className="truncate font-mono text-[10px] uppercase tracking-wider text-text-muted">
                  {style.blurb}
                </p>
              </div>
              <motion.span
                className="h-2.5 w-2.5 shrink-0 rounded-pill"
                style={{ backgroundColor: style.swatch }}
                animate={{ opacity: [1, 0.4, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </div>
          </button>
        );
      })}
    </div>
  );
}
