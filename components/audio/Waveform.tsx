"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";

interface WaveformProps {
  /** stable seed so a track's shape doesn't change each render */
  seed?: number;
  bars?: number;
  color?: string;
  /** animate bars (playing) vs. static silhouette */
  playing?: boolean;
  className?: string;
  height?: number;
}

/** Seeded pseudo-random for deterministic waveform shapes. */
function rng(seed: number) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

/**
 * Animated SVG (not canvas) waveform. Renders a mirrored bar field; when
 * `playing`, each bar gently breathes with a staggered loop.
 */
export function Waveform({
  seed = 7,
  bars = 56,
  color = "#C9A96E",
  playing = false,
  className,
  height = 48,
}: WaveformProps) {
  const heights = useMemo(() => {
    const next = rng(seed);
    return Array.from({ length: bars }, (_, i) => {
      const env = Math.sin((i / bars) * Math.PI); // taper at edges
      return 0.15 + next() * 0.85 * (0.4 + env * 0.6);
    });
  }, [seed, bars]);

  const gap = 1.4;
  const barWidth = (100 - gap * (bars - 1)) / bars;

  return (
    <svg
      viewBox={`0 0 100 ${height}`}
      preserveAspectRatio="none"
      className={className}
      style={{ width: "100%", height }}
      aria-hidden
    >
      {heights.map((h, i) => {
        const x = i * (barWidth + gap);
        const full = h * height;
        const y = (height - full) / 2;
        return (
          <motion.rect
            key={i}
            x={x}
            width={barWidth}
            rx={barWidth / 2}
            fill={color}
            initial={{ height: full, y }}
            animate={
              playing
                ? {
                    height: [full, full * 0.5, full * 1.05, full * 0.7, full],
                    y: [
                      y,
                      (height - full * 0.5) / 2,
                      (height - full * 1.05) / 2,
                      (height - full * 0.7) / 2,
                      y,
                    ],
                  }
                : { height: full, y }
            }
            transition={
              playing
                ? {
                    duration: 1.1 + (i % 5) * 0.12,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: (i % 7) * 0.04,
                  }
                : { duration: 0.3 }
            }
            opacity={0.55 + h * 0.45}
          />
        );
      })}
    </svg>
  );
}
