"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { positionClass, type CaptionProps } from "./types";
import { useTypewriter } from "./useTypewriter";

/** Thin italic serif, soft pink, revealed by a typewriter with a caret. */
export function DarkFeminine({
  text,
  duration = 2200,
  position = "center",
  replayKey = 0,
  className,
}: CaptionProps) {
  const shown = useTypewriter(text, duration, replayKey);
  const done = shown.length === text.length;

  return (
    <div className={cn("pointer-events-none absolute inset-0 flex px-[9%]", positionClass[position], className)}>
      <motion.p
        key={replayKey}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="text-center font-display font-light italic"
        style={{
          fontSize: "clamp(1.5rem, 5cqw, 3rem)",
          lineHeight: 1.2,
          color: "#F4C4E0",
          textShadow: "0 0 24px rgba(199,125,255,0.45)",
        }}
      >
        {shown}
        <span
          className={cn(
            "ml-0.5 inline-block w-[2px] self-stretch align-middle",
            done ? "animate-flicker" : "",
          )}
          style={{
            height: "1em",
            background: "#F4C4E0",
            verticalAlign: "-0.1em",
          }}
        />
      </motion.p>
    </div>
  );
}
