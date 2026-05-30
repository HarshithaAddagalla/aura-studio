"use client";

import { forwardRef, type HTMLAttributes, type ReactNode } from "react";
import { motion, type HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

interface GlassCardProps extends Omit<HTMLMotionProps<"div">, "ref"> {
  children: ReactNode;
  /** adds a gold glow + lift on hover */
  interactive?: boolean;
  className?: string;
}

/** Glassmorphism surface with optional interactive lift + sheen. */
export const GlassCard = forwardRef<HTMLDivElement, GlassCardProps>(
  function GlassCard({ children, interactive = false, className, ...props }, ref) {
    return (
      <motion.div
        ref={ref}
        whileHover={
          interactive
            ? { y: -6, transition: { type: "spring", stiffness: 300, damping: 24 } }
            : undefined
        }
        className={cn(
          "glass relative overflow-hidden rounded-lg",
          interactive &&
            "cursor-pointer transition-shadow duration-base hover:shadow-glow",
          className,
        )}
        {...props}
      >
        {/* top hairline sheen */}
        <span
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent"
        />
        {children}
      </motion.div>
    );
  },
);

/** Plain (non-motion) glass surface for static contexts. */
export const GlassPanel = forwardRef<
  HTMLDivElement,
  HTMLAttributes<HTMLDivElement>
>(function GlassPanel({ className, children, ...props }, ref) {
  return (
    <div
      ref={ref}
      className={cn("glass rounded-lg", className)}
      {...props}
    >
      {children}
    </div>
  );
});
