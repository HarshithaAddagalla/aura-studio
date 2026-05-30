/**
 * Aura Studio — Design System
 * Single source of truth for color, type, spacing, motion.
 * Tailwind theme (tailwind.config.ts) is derived from these tokens,
 * and runtime code (Three.js, GSAP, Framer Motion) imports them directly.
 */

export const colors = {
  // Surfaces — layered near-black depth
  bg: "#080808",
  surface: "#0F0F0F",
  card: "#161616",
  cardElevated: "#1C1C1C",
  hairline: "#242424",

  // Accents
  gold: "#C9A96E",
  violet: "#8B5CF6",
  cyan: "#06B6D4",

  // Text
  textPrimary: "#F5F0E8",
  textSecondary: "#9B9690",
  textMuted: "#5E5A55",

  // Semantic
  success: "#6EC9A0",
  danger: "#E06A6A",
  warning: "#E0B36A",
} as const;

export const gradients = {
  /** gold → violet (primary brand sweep) */
  aura: "linear-gradient(135deg, #C9A96E 0%, #8B5CF6 100%)",
  /** violet → cyan (energetic / AI) */
  flux: "linear-gradient(135deg, #8B5CF6 0%, #06B6D4 100%)",
  /** full spectrum sweep used on hero accents */
  spectrum: "linear-gradient(120deg, #C9A96E 0%, #8B5CF6 50%, #06B6D4 100%)",
  /** subtle surface sheen for glass cards */
  glassSheen:
    "linear-gradient(135deg, rgba(245,240,232,0.08) 0%, rgba(245,240,232,0.02) 100%)",
} as const;

export const fontFamily = {
  display: "var(--font-display)", // Cormorant Garamond
  body: "var(--font-body)", // Inter
  mono: "var(--font-mono)", // JetBrains Mono
} as const;

/** 4px base spacing scale */
export const spacing = {
  px: "1px",
  0.5: "2px",
  1: "4px",
  2: "8px",
  3: "12px",
  4: "16px",
  5: "20px",
  6: "24px",
  8: "32px",
  10: "40px",
  12: "48px",
  16: "64px",
  20: "80px",
  24: "96px",
  32: "128px",
} as const;

export const radius = {
  sm: "8px",
  md: "12px",
  lg: "18px",
  xl: "26px",
  pill: "999px",
} as const;

export const shadows = {
  card: "0 12px 40px -12px rgba(0,0,0,0.7)",
  glow: "0 0 32px -4px rgba(201,169,110,0.35)",
  glowViolet: "0 0 32px -4px rgba(139,92,246,0.4)",
  inset: "inset 0 1px 0 0 rgba(245,240,232,0.06)",
} as const;

export const layout = {
  sidebarCollapsed: 64,
  sidebarExpanded: 240,
  topNavHeight: 72,
  aiDrawerWidth: 380,
} as const;

/** Motion language — keep all timings/easings consistent across libs */
export const motion = {
  duration: {
    fast: 0.18,
    base: 0.3,
    slow: 0.6,
  },
  ease: {
    /** smooth default */
    out: [0.22, 1, 0.36, 1] as [number, number, number, number],
    /** cinematic in-out */
    inOut: [0.65, 0, 0.35, 1] as [number, number, number, number],
  },
  spring: {
    soft: { type: "spring", stiffness: 260, damping: 26, mass: 0.9 },
    snappy: { type: "spring", stiffness: 420, damping: 32 },
  },
} as const;

export type ColorToken = keyof typeof colors;
export type GradientToken = keyof typeof gradients;

const designSystem = {
  colors,
  gradients,
  fontFamily,
  spacing,
  radius,
  shadows,
  layout,
  motion,
};

export default designSystem;
