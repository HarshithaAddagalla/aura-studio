import type { AICaption, MediaAsset } from "@/lib/types";

export interface ReelCompositionProps {
  projectName: string;
  media: MediaAsset[];
  captions: AICaption[];
  /** CSS filter string applied as the mood color grade */
  moodGrade: string;
  /** accent color for captions / chrome */
  moodAccent: string;
  /** caption style id (maps to Phase 4 styles) */
  captionStyleId: string;
  /** opening hook overlay text */
  hookText?: string;
  /** letterbox bars for cinematic moods */
  letterbox: boolean;
  durationSeconds: number;
}

/** Default props so the Player always has something cinematic to show. */
export const defaultReelProps: ReelCompositionProps = {
  projectName: "Untitled Reel",
  media: [],
  captions: [],
  moodGrade: "contrast(1.08) saturate(0.92)",
  moodAccent: "#C9A96E",
  captionStyleId: "CinematicSerif",
  hookText: "Direct the reel the algorithm remembers",
  letterbox: true,
  durationSeconds: 30,
};
