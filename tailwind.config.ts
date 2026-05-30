import type { Config } from "tailwindcss";
import {
  colors,
  radius,
  spacing,
  shadows,
  layout,
} from "./styles/design-system";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    // Replace the default palette entirely — only Aura tokens are allowed.
    colors: {
      transparent: "transparent",
      current: "currentColor",
      bg: colors.bg,
      surface: colors.surface,
      card: colors.card,
      "card-elevated": colors.cardElevated,
      hairline: colors.hairline,
      gold: colors.gold,
      violet: colors.violet,
      cyan: colors.cyan,
      "text-primary": colors.textPrimary,
      "text-secondary": colors.textSecondary,
      "text-muted": colors.textMuted,
      success: colors.success,
      danger: colors.danger,
      warning: colors.warning,
    },
    extend: {
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      spacing,
      borderRadius: radius,
      boxShadow: shadows,
      width: {
        "sidebar-collapsed": `${layout.sidebarCollapsed}px`,
        "sidebar-expanded": `${layout.sidebarExpanded}px`,
        "ai-drawer": `${layout.aiDrawerWidth}px`,
      },
      height: {
        topnav: `${layout.topNavHeight}px`,
      },
      backgroundImage: {
        "gradient-aura": "linear-gradient(135deg, #C9A96E 0%, #8B5CF6 100%)",
        "gradient-flux": "linear-gradient(135deg, #8B5CF6 0%, #06B6D4 100%)",
        "gradient-spectrum":
          "linear-gradient(120deg, #C9A96E 0%, #8B5CF6 50%, #06B6D4 100%)",
        "glass-sheen":
          "linear-gradient(135deg, rgba(245,240,232,0.08) 0%, rgba(245,240,232,0.02) 100%)",
        "grain":
          "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.4'/%3E%3C/svg%3E\")",
      },
      backdropBlur: {
        xs: "2px",
      },
      transitionTimingFunction: {
        "aura-out": "cubic-bezier(0.22, 1, 0.36, 1)",
        "aura-in-out": "cubic-bezier(0.65, 0, 0.35, 1)",
      },
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        "float-slow": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
        "gradient-pan": {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        flicker: {
          "0%, 100%": { opacity: "1" },
          "41%": { opacity: "1" },
          "42%": { opacity: "0.4" },
          "43%": { opacity: "1" },
          "92%": { opacity: "1" },
          "93%": { opacity: "0.6" },
          "94%": { opacity: "1" },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        shimmer: "shimmer 2.2s linear infinite",
        "float-slow": "float-slow 6s ease-in-out infinite",
        "gradient-pan": "gradient-pan 8s ease infinite",
        flicker: "flicker 4s linear infinite",
        "fade-up": "fade-up 0.6s cubic-bezier(0.22,1,0.36,1) forwards",
      },
    },
  },
  plugins: [],
};

export default config;
