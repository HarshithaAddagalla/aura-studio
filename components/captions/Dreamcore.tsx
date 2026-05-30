"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { motionFor } from "./animations";
import { positionClass, type CaptionProps } from "./types";

/** Pastel text wrapped in a blurred glow, gently floating. */
export function Dreamcore({
  text,
  animation = "float",
  position = "center",
  replayKey = 0,
  className,
}: CaptionProps) {
  const m = motionFor(animation);
  return (
    <div className={cn("pointer-events-none absolute inset-0 flex px-[9%]", positionClass[position], className)}>
      <motion.div
        key={replayKey}
        initial={m.initial}
        animate={m.animate}
        transition={m.transition}
        className="relative text-center"
      >
        {/* blurred glow echo */}
        <span
          aria-hidden
          className="absolute inset-0 select-none blur-xl"
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "clamp(1.6rem, 5.4cqw, 3.2rem)",
            fontWeight: 600,
            color: "#C7B6FF",
            opacity: 0.9,
          }}
        >
          {text}
        </span>
        <span
          className="relative font-body font-semibold"
          style={{
            fontSize: "clamp(1.6rem, 5.4cqw, 3.2rem)",
            letterSpacing: "0.04em",
            lineHeight: 1.15,
            color: "#EAF0FF",
            textShadow: "0 0 30px rgba(139,92,246,0.9), 0 0 60px rgba(6,182,212,0.5)",
          }}
        >
          {text}
        </span>
      </motion.div>
    </div>
  );
}
