"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { positionClass, type CaptionProps } from "./types";
import { useTypewriter } from "./useTypewriter";

/** Monospace, revealed keystroke-by-keystroke on a dark slab with a caret. */
export function RetroTypewriter({
  text,
  duration = 1800,
  position = "lower-third",
  replayKey = 0,
  className,
}: CaptionProps) {
  const shown = useTypewriter(text, duration, replayKey);
  const done = shown.length === text.length;

  return (
    <div className={cn("pointer-events-none absolute inset-0 flex px-[8%]", positionClass[position], className)}>
      <motion.p
        key={replayKey}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
        className="rounded-sm bg-bg/45 px-4 py-2 text-center font-mono font-medium text-text-primary backdrop-blur-sm"
        style={{
          fontSize: "clamp(0.95rem, 3.2cqw, 1.5rem)",
          letterSpacing: "0.02em",
          lineHeight: 1.35,
        }}
      >
        {shown}
        <span
          className={cn("ml-0.5 inline-block", done ? "animate-flicker" : "")}
          style={{ color: "#C9A96E" }}
        >
          ▋
        </span>
      </motion.p>
    </div>
  );
}
