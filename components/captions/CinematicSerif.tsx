"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { motionFor } from "./animations";
import { positionClass, type CaptionProps } from "./types";

/** Large warm-white serif, slides in, sits above the letterbox bar. */
export function CinematicSerif({
  text,
  animation = "slide-in",
  position = "letterbox-bottom",
  replayKey = 0,
  className,
}: CaptionProps) {
  const m = motionFor(animation);
  return (
    <div className={cn("pointer-events-none absolute inset-0 flex px-[7%]", positionClass[position], className)}>
      <motion.p
        key={replayKey}
        initial={m.initial}
        animate={m.animate}
        transition={m.transition}
        className="text-center font-display font-medium text-text-primary"
        style={{
          fontSize: "clamp(1.8rem, 6cqw, 3.6rem)",
          lineHeight: 1.08,
          textShadow: "0 4px 30px rgba(0,0,0,0.6), 0 0 40px rgba(201,169,110,0.18)",
        }}
      >
        {text}
      </motion.p>
    </div>
  );
}
