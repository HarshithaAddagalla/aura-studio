/** Aura Studio — shared domain types (strict, no `any`). */

export type Platform = "instagram" | "tiktok" | "youtube-shorts";

export type DurationSeconds = 15 | 30 | 60 | 90;

export type MoodId =
  | "cinematic"
  | "nostalgic"
  | "dark-feminine"
  | "dreamcore"
  | "old-money"
  | "vhs-memory";

export type PresetId =
  | "old-money"
  | "dreamcore"
  | "dark-feminine"
  | "film-diary"
  | "luxury-creator"
  | "vhs-memory"
  | "cinematic-documentary"
  | "anime-edit"
  | "retro-luxury"
  | "nostalgic-storytelling";

export type MediaType = "video" | "image" | "audio";

export interface MediaAsset {
  id: string;
  name: string;
  type: MediaType;
  url: string;
  thumbnailUrl?: string;
  durationMs?: number;
  width?: number;
  height?: number;
  createdAt: string;
}

export type TrackType = "music" | "sfx" | "voiceover" | "ambience" | "video";

export interface Clip {
  id: string;
  trackId: string;
  assetId?: string;
  label: string;
  startMs: number;
  durationMs: number;
  color?: string;
}

export interface Track {
  id: string;
  type: TrackType;
  name: string;
  volume: number; // 0..1
  muted: boolean;
  solo: boolean;
}

export interface AIHook {
  id: string;
  text: string;
  style: string;
  score: number; // 0..100 viral potential
  accepted: boolean;
}

export interface AICaption {
  id: string;
  text: string;
  styleId: string;
  startMs: number;
  durationMs: number;
}

export interface AIScene {
  id: string;
  title: string;
  description: string;
  startMs: number;
  durationMs: number;
  pacing: "slow" | "medium" | "fast";
}

export interface Voiceover {
  id: string;
  voiceName: string;
  url?: string;
  durationMs?: number;
  status: "idle" | "generating" | "ready" | "error";
}

export type PanelId = "media" | "ai-director" | "presets" | "audio" | null;

/** Recent-project summary used on the dashboard. */
export interface ProjectSummary {
  id: string;
  name: string;
  presetId: PresetId;
  platform: Platform;
  durationSeconds: DurationSeconds;
  thumbnailGradient: string;
  updatedAtLabel: string;
  progress: number; // 0..100 edit completeness
}
