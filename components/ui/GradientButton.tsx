"use client";

import { type ReactNode } from "react";
import { motion, type HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

interface GradientButtonProps
  extends Omit<HTMLMotionProps<"button">, "ref" | "children"> {
  children: ReactNode;
  /** filled = solid gradient, outline = gradient border on dark */
  variant?: "filled" | "outline";
  size?: "sm" | "md";
}

/**
 * Gradient-border button. The "outline" variant uses a masked double
 * background so only the 1px border carries the gradient.
 */
export function GradientButton({
  children,
  variant = "outline",
  size = "md",
  className,
  ...props
}: GradientButtonProps) {
  const sizing =
    size === "sm" ? "px-4 py-2 text-xs" : "px-5 py-2.5 text-sm";

  if (variant === "filled") {
    return (
      <motion.button
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        transition={{ type: "spring", stiffness: 420, damping: 28 }}
        className={cn(
          "focus-aura inline-flex items-center justify-center gap-2 rounded-pill bg-gradient-aura font-body font-semibold text-bg",
          sizing,
          className,
        )}
        {...props}
      >
        {children}
      </motion.button>
    );
  }

  return (
    <motion.button
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 420, damping: 28 }}
      className={cn(
        "focus-aura group relative inline-flex items-center justify-center gap-2 rounded-pill font-body font-semibold text-text-primary",
        sizing,
        className,
      )}
      {...props}
    >
      {/* gradient border via padding-box / border-box mask trick */}
      <span
        aria-hidden
        className="absolute inset-0 rounded-pill bg-gradient-aura opacity-80 transition-opacity duration-base group-hover:opacity-100"
        style={{
          padding: "1px",
          WebkitMask:
            "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
          WebkitMaskComposite: "xor",
          maskComposite: "exclude",
        }}
      />
      <span className="absolute inset-[1px] rounded-pill bg-card/80 backdrop-blur-sm transition-colors duration-base group-hover:bg-card-elevated" />
      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </motion.button>
  );
}
