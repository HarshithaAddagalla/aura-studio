import type { ProjectSummary } from "@/lib/types";

/** Realistic creator projects used to seed the dashboard before Supabase wiring. */
export const sampleProjects: ProjectSummary[] = [
  {
    id: "prj-amalfi-mornings",
    name: "Amalfi Mornings",
    presetId: "old-money",
    platform: "instagram",
    durationSeconds: 30,
    thumbnailGradient: "linear-gradient(135deg, #C9A96E 0%, #6E5B3E 100%)",
    updatedAtLabel: "Edited 2h ago",
    progress: 82,
  },
  {
    id: "prj-3am-thoughts",
    name: "3AM Thoughts",
    presetId: "dreamcore",
    platform: "tiktok",
    durationSeconds: 15,
    thumbnailGradient: "linear-gradient(135deg, #8B5CF6 0%, #06B6D4 100%)",
    updatedAtLabel: "Edited yesterday",
    progress: 47,
  },
  {
    id: "prj-her-era",
    name: "Her Villain Era",
    presetId: "dark-feminine",
    platform: "instagram",
    durationSeconds: 30,
    thumbnailGradient: "linear-gradient(135deg, #1C1C1C 0%, #8B5CF6 120%)",
    updatedAtLabel: "Edited 3 days ago",
    progress: 100,
  },
  {
    id: "prj-tokyo-tape",
    name: "Tokyo on Tape",
    presetId: "vhs-memory",
    platform: "youtube-shorts",
    durationSeconds: 60,
    thumbnailGradient: "linear-gradient(135deg, #06B6D4 0%, #1C1C1C 100%)",
    updatedAtLabel: "Edited 4 days ago",
    progress: 64,
  },
  {
    id: "prj-founder-diary",
    name: "Founder Diary · Ep. 04",
    presetId: "cinematic-documentary",
    platform: "youtube-shorts",
    durationSeconds: 90,
    thumbnailGradient: "linear-gradient(135deg, #C9A96E 0%, #161616 100%)",
    updatedAtLabel: "Edited last week",
    progress: 38,
  },
  {
    id: "prj-soft-launch",
    name: "Soft Launch",
    presetId: "luxury-creator",
    platform: "instagram",
    durationSeconds: 15,
    thumbnailGradient: "linear-gradient(135deg, #C9A96E 0%, #8B5CF6 90%)",
    updatedAtLabel: "Edited last week",
    progress: 91,
  },
];

export const platformLabel: Record<ProjectSummary["platform"], string> = {
  instagram: "Reels",
  tiktok: "TikTok",
  "youtube-shorts": "Shorts",
};

export const platformAspect: Record<ProjectSummary["platform"], string> = {
  instagram: "9:16",
  tiktok: "9:16",
  "youtube-shorts": "9:16",
};
