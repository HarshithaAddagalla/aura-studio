import type { DurationSeconds, Platform } from "@/lib/types";

export interface PlatformMeta {
  id: Platform;
  name: string;
  handle: string;
  aspect: string;
  width: number;
  height: number;
  /** safe-zone hint shown under the preview */
  safeZone: string;
}

export const platforms: PlatformMeta[] = [
  {
    id: "instagram",
    name: "Instagram",
    handle: "Reels",
    aspect: "9:16",
    width: 1080,
    height: 1920,
    safeZone: "Keep text 220px from bottom (UI overlap)",
  },
  {
    id: "tiktok",
    name: "TikTok",
    handle: "For You",
    aspect: "9:16",
    width: 1080,
    height: 1920,
    safeZone: "Right rail + caption cover lower third",
  },
  {
    id: "youtube-shorts",
    name: "YouTube",
    handle: "Shorts",
    aspect: "9:16",
    width: 1080,
    height: 1920,
    safeZone: "Title sits bottom-left; avoid that corner",
  },
];

export const platformById: Record<Platform, PlatformMeta> = platforms.reduce(
  (acc, p) => {
    acc[p.id] = p;
    return acc;
  },
  {} as Record<Platform, PlatformMeta>,
);

export const durationOptions: DurationSeconds[] = [15, 30, 60, 90];
