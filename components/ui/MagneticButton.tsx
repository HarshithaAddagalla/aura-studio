"use client";

import { useRef, type ReactNode } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";

interface MagneticButtonProps {
  children: ReactNode;
  onClick?: () => void;
  className?: string;
  /** how far the button drifts toward the cursor, in px */
  strength?: number;
  ariaLabel?: string;
}

/**
 * A button whose contents drift toward the cursor with spring physics,
 * then settle back on leave. Used for primary CTAs.
 */
export function MagneticButton({
  children,
  onClick,
  className,
  strength = 22,
  ariaLabel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement>(null);

  const mvX = useMotionValue(0);
  const mvY = useMotionValue(0);
  const x = useSpring(mvX, { stiffness: 260, damping: 18, mass: 0.6 });
  const y = useSpring(mvY, { stiffness: 260, damping: 18, mass: 0.6 });

  // Inner content drifts slightly more than the shell for parallax depth.
  const innerX = useTransform(x, (v) => v * 0.4);
  const innerY = useTransform(y, (v) => v * 0.4);

  function handleMove(e: React.MouseEvent<HTMLButtonElement>) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    mvX.set((relX / (rect.width / 2)) * strength);
    mvY.set((relY / (rect.height / 2)) * strength);
  }

  function reset() {
    mvX.set(0);
    mvY.set(0);
  }

  return (
    <motion.button
      ref={ref}
      type="button"
      aria-label={ariaLabel}
      onClick={onClick}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      style={{ x, y }}
      whileTap={{ scale: 0.96 }}
      className={cn(
        "focus-aura relative inline-flex items-center justify-center gap-2 overflow-hidden",
        "rounded-pill bg-gradient-aura px-8 py-4 font-body text-sm font-semibold",
        "text-bg shadow-glow transition-shadow duration-base hover:shadow-glowViolet",
        className,
      )}
    >
      <motion.span style={{ x: innerX, y: innerY }} className="relative z-10 flex items-center gap-2">
        {children}
      </motion.span>
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 -translate-x-full bg-glass-sheen transition-transform duration-700 ease-aura-out hover:translate-x-full"
      />
    </motion.button>
  );
}
