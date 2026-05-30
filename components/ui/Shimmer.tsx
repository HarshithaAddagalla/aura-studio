import { cn } from "@/lib/utils";

interface ShimmerProps {
  className?: string;
  /** rounded radius token */
  rounded?: "sm" | "md" | "lg" | "pill";
}

/** Gold-tinted skeleton shimmer — the canonical Aura loading state. */
export function Shimmer({ className, rounded = "md" }: ShimmerProps) {
  const radius =
    rounded === "pill"
      ? "rounded-pill"
      : rounded === "lg"
        ? "rounded-lg"
        : rounded === "sm"
          ? "rounded-sm"
          : "rounded-md";
  return (
    <div
      role="status"
      aria-busy="true"
      aria-label="Loading"
      className={cn(
        "relative overflow-hidden bg-card",
        radius,
        className,
      )}
    >
      <div className="absolute inset-0 shimmer-gold animate-shimmer" />
    </div>
  );
}

/** Convenience: a stack of shimmer lines for text placeholders. */
export function ShimmerText({
  lines = 3,
  className,
}: {
  lines?: number;
  className?: string;
}) {
  return (
    <div className={cn("space-y-3", className)}>
      {Array.from({ length: lines }).map((_, i) => (
        <Shimmer
          key={i}
          rounded="pill"
          className={cn("h-3", i === lines - 1 ? "w-2/3" : "w-full")}
        />
      ))}
    </div>
  );
}
