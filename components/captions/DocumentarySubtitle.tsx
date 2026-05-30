"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { motionFor } from "./animations";
import { positionClass, type CaptionProps } from "./types";

/** Bottom-aligned subtitle on a semi-transparent slab. Broadcast-clean. */
export function DocumentarySubtitle({
  text,
  animation = "fade",
  position = "bottom",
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
        className="rounded-sm bg-bg/55 px-4 py-2 text-center font-body font-medium text-text-primary backdrop-blur-sm"
        style={{
          fontSize: "clamp(1rem, 3.4cqw, 1.6rem)",
          lineHeight: 1.3,
        }}
      >
        {text}
      </motion.p>
    </div>
  );
}
