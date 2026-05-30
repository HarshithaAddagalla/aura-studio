"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { motionFor } from "./animations";
import { positionClass, type CaptionProps } from "./types";

/** Cormorant Garamond, warm gold, gentle fade-up. Editorial luxury. */
export function LuxuryEditorial({
  text,
  animation = "fade-up",
  position = "lower-third",
  replayKey = 0,
  className,
}: CaptionProps) {
  const m = motionFor(animation);
  return (
    <div className={cn("pointer-events-none absolute inset-0 flex px-[8%]", positionClass[position], className)}>
      <motion.p
        key={replayKey}
        initial={m.initial}
        animate={m.animate}
        transition={m.transition}
        className="text-center font-display italic text-gold"
        style={{
          fontSize: "clamp(1.5rem, 5cqw, 3rem)",
          letterSpacing: "0.01em",
          textShadow: "0 2px 24px rgba(0,0,0,0.55)",
          lineHeight: 1.15,
        }}
      >
        {text}
      </motion.p>
    </div>
  );
}
