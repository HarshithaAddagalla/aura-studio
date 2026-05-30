"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { motionFor } from "./animations";
import { positionClass, type CaptionProps } from "./types";

/** Heavy outlined impact text, scales in hard on the beat. */
export function AnimeCaption({
  text,
  animation = "scale-in",
  position = "center",
  replayKey = 0,
  className,
}: CaptionProps) {
  const m = motionFor(animation);
  return (
    <div className={cn("pointer-events-none absolute inset-0 flex px-[6%]", positionClass[position], className)}>
      <motion.p
        key={replayKey}
        initial={m.initial}
        animate={m.animate}
        transition={m.transition}
        className="text-center font-body uppercase italic"
        style={{
          fontSize: "clamp(2rem, 7cqw, 4.2rem)",
          fontWeight: 900,
          letterSpacing: "-0.01em",
          lineHeight: 0.95,
          color: "#F5F0E8",
          WebkitTextStroke: "2.5px #080808",
          textShadow:
            "4px 4px 0 #FF2D78, -2px -2px 0 #06B6D4, 0 0 30px rgba(255,45,120,0.5)",
          paintOrder: "stroke fill",
        }}
      >
        {text}
      </motion.p>
    </div>
  );
}
