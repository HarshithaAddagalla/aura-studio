import type { MoodId } from "@/lib/types";

export interface MoodMeta {
  id: MoodId;
  name: string;
  tagline: string;
  /** preview gradient for the mood card */
  gradient: string;
  /** CSS filter applied to the live preview as a color grade */
  grade: string;
  /** accent used for text + chips when this mood is active */
  accent: string;
}

export const moods: MoodMeta[] = [
  {
    id: "cinematic",
    name: "Cinematic",
    tagline: "Wide, deliberate, filmic",
    gradient: "linear-gradient(135deg, #1C1C1C 0%, #C9A96E 140%)",
    grade: "contrast(1.08) saturate(0.92) brightness(0.98)",
    accent: "#C9A96E",
  },
  {
    id: "nostalgic",
    name: "Nostalgic",
    tagline: "Warm, faded, remembered",
    gradient: "linear-gradient(135deg, #6E5B3E 0%, #C9A96E 120%)",
    grade: "sepia(0.28) contrast(0.95) saturate(1.05) brightness(1.02)",
    accent: "#E0B36A",
  },
  {
    id: "dark-feminine",
    name: "Dark Feminine",
    tagline: "Sharp, sultry, in control",
    gradient: "linear-gradient(135deg, #161616 0%, #8B5CF6 150%)",
    grade: "contrast(1.15) saturate(0.85) brightness(0.9)",
    accent: "#C77DFF",
  },
  {
    id: "dreamcore",
    name: "Dreamcore",
    tagline: "Soft, surreal, floating",
    gradient: "linear-gradient(135deg, #8B5CF6 0%, #06B6D4 120%)",
    grade: "saturate(1.25) brightness(1.08) blur(0.3px)",
    accent: "#06B6D4",
  },
  {
    id: "old-money",
    name: "Old Money",
    tagline: "Quiet, composed, timeless",
    gradient: "linear-gradient(135deg, #C9A96E 0%, #4A3F2A 130%)",
    grade: "sepia(0.12) contrast(1.05) saturate(0.9) brightness(1)",
    accent: "#C9A96E",
  },
  {
    id: "vhs-memory",
    name: "VHS Memory",
    tagline: "Tape grain, glitch, rewind",
    gradient: "linear-gradient(135deg, #06B6D4 0%, #161616 120%)",
    grade: "contrast(1.2) saturate(1.3) hue-rotate(-6deg) brightness(0.95)",
    accent: "#06B6D4",
  },
];

export const moodById: Record<MoodId, MoodMeta> = moods.reduce(
  (acc, m) => {
    acc[m.id] = m;
    return acc;
  },
  {} as Record<MoodId, MoodMeta>,
);
