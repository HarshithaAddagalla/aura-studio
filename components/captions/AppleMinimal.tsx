"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { motionFor } from "./animations";
import { positionClass, type CaptionProps } from "./types";

/** SF-Pro-style clean sans, centered, soft fade. Tight tracking. */
export function AppleMinimal({
  text,
  animation = "fade",
  position = "center",
  replayKey = 0,
  className,
}: CaptionProps) {
  const m = motionFor(animation);
  return (
    <div className={cn("pointer-events-none absolute inset-0 flex px-[10%]", positionClass[position], className)}>
      <motion.p
        key={replayKey}
        initial={m.initial}
        animate={m.animate}
        transition={m.transition}
        className="text-center font-body font-semibold text-text-primary"
        style={{
          fontSize: "clamp(1.6rem, 5.2cqw, 3rem)",
          letterSpacing: "-0.02em",
          lineHeight: 1.1,
          textShadow: "0 2px 20px rgba(0,0,0,0.4)",
        }}
      >
        {text}
      </motion.p>
    </div>
  );
}
