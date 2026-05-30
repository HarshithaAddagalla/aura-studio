"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { motionFor } from "./animations";
import { positionClass, type CaptionProps } from "./types";

/** Phosphor-green mono on a scanline overlay, with a flicker. */
export function VHSCaption({
  text,
  animation = "flicker",
  position = "bottom",
  replayKey = 0,
  className,
}: CaptionProps) {
  const m = motionFor(animation);
  return (
    <div className={cn("pointer-events-none absolute inset-0 flex px-[7%]", positionClass[position], className)}>
      {/* scanline overlay */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-30 mix-blend-overlay"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, rgba(0,0,0,0.6) 0px, rgba(0,0,0,0.6) 1px, transparent 2px, transparent 4px)",
        }}
      />
      <motion.p
        key={replayKey}
        initial={m.initial}
        animate={m.animate}
        transition={m.transition}
        className="animate-flicker text-center font-mono font-medium uppercase"
        style={{
          fontSize: "clamp(1rem, 3.4cqw, 1.7rem)",
          letterSpacing: "0.12em",
          color: "#7CFFB2",
          textShadow:
            "0 0 10px rgba(124,255,178,0.8), 1.5px 0 0 rgba(224,85,106,0.7), -1.5px 0 0 rgba(6,182,212,0.7)",
        }}
      >
        {text}
      </motion.p>
    </div>
  );
}
