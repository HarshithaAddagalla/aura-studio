import { create } from "zustand";
import { devtools } from "zustand/middleware";
import type {
  AICaption,
  AIHook,
  AIScene,
  Clip,
  DurationSeconds,
  MediaAsset,
  MoodId,
  PanelId,
  Platform,
  PresetId,
  Track,
  Voiceover,
} from "@/lib/types";

/* ----------------------------------------------------------------------------
 * Project slice
 * ------------------------------------------------------------------------- */
interface ProjectSlice {
  id: string | null;
  name: string;
  script: string;
  media: MediaAsset[];
  durationSeconds: DurationSeconds;
  platform: Platform;
  mood: MoodId;
  presetId: PresetId | null;
  /** chosen caption style id (matches components/captions style ids) */
  captionStyleId: string | null;
  setProject: (p: Partial<ProjectSlice>) => void;
  setName: (name: string) => void;
  setScript: (script: string) => void;
  addMedia: (asset: MediaAsset) => void;
  removeMedia: (assetId: string) => void;
  setPlatform: (platform: Platform) => void;
  setDuration: (durationSeconds: DurationSeconds) => void;
  setMood: (mood: MoodId) => void;
  applyPreset: (presetId: PresetId) => void;
  setCaptionStyle: (styleId: string) => void;
}

/* ----------------------------------------------------------------------------
 * Timeline slice
 * ------------------------------------------------------------------------- */
interface TimelineSlice {
  tracks: Track[];
  clips: Clip[];
  playheadMs: number;
  zoom: number; // px per second
  setPlayhead: (ms: number) => void;
  setZoom: (zoom: number) => void;
  addClip: (clip: Clip) => void;
  moveClip: (clipId: string, startMs: number, trackId?: string) => void;
  removeClip: (clipId: string) => void;
}

/* ----------------------------------------------------------------------------
 * AI slice
 * ------------------------------------------------------------------------- */
interface AISlice {
  hooks: AIHook[];
  captions: AICaption[];
  scenes: AIScene[];
  voiceover: Voiceover | null;
  isGenerating: boolean;
  generationError: string | null;
  setHooks: (hooks: AIHook[]) => void;
  toggleHook: (hookId: string) => void;
  setCaptions: (captions: AICaption[]) => void;
  setScenes: (scenes: AIScene[]) => void;
  setVoiceover: (voiceover: Voiceover | null) => void;
  setGenerating: (isGenerating: boolean) => void;
  setGenerationError: (error: string | null) => void;
}

/* ----------------------------------------------------------------------------
 * Audio slice
 * ------------------------------------------------------------------------- */
interface AudioSlice {
  audioTracks: Track[];
  masterVolume: number; // 0..1
  isPlaying: boolean;
  setMasterVolume: (v: number) => void;
  setTrackVolume: (trackId: string, v: number) => void;
  toggleMute: (trackId: string) => void;
  toggleSolo: (trackId: string) => void;
  setPlaying: (isPlaying: boolean) => void;
}

/* ----------------------------------------------------------------------------
 * UI slice
 * ------------------------------------------------------------------------- */
interface UISlice {
  sidebarOpen: boolean;
  aiDrawerOpen: boolean;
  activePanel: PanelId;
  toggleSidebar: () => void;
  setSidebar: (open: boolean) => void;
  toggleAIDrawer: () => void;
  setAIDrawer: (open: boolean) => void;
  setActivePanel: (panel: PanelId) => void;
}

export type StudioState = ProjectSlice &
  TimelineSlice &
  AISlice &
  AudioSlice &
  UISlice;

const defaultTracks: Track[] = [
  { id: "trk-music", type: "music", name: "Music", volume: 0.7, muted: false, solo: false },
  { id: "trk-sfx", type: "sfx", name: "SFX", volume: 0.6, muted: false, solo: false },
  { id: "trk-vo", type: "voiceover", name: "Voiceover", volume: 0.9, muted: false, solo: false },
  { id: "trk-amb", type: "ambience", name: "Ambience", volume: 0.4, muted: false, solo: false },
];

export const useStudioStore = create<StudioState>()(
  devtools(
    (set) => ({
      /* ---- project ---- */
      id: null,
      name: "Untitled Reel",
      script: "",
      media: [],
      durationSeconds: 30,
      platform: "instagram",
      mood: "cinematic",
      presetId: null,
      captionStyleId: null,
      setProject: (p) => set((s) => ({ ...s, ...p }), false, "project/set"),
      setName: (name) => set({ name }, false, "project/setName"),
      setScript: (script) => set({ script }, false, "project/setScript"),
      addMedia: (asset) =>
        set((s) => ({ media: [...s.media, asset] }), false, "project/addMedia"),
      removeMedia: (assetId) =>
        set(
          (s) => ({ media: s.media.filter((m) => m.id !== assetId) }),
          false,
          "project/removeMedia",
        ),
      setPlatform: (platform) => set({ platform }, false, "project/setPlatform"),
      setDuration: (durationSeconds) =>
        set({ durationSeconds }, false, "project/setDuration"),
      setMood: (mood) => set({ mood }, false, "project/setMood"),
      applyPreset: (presetId) => set({ presetId }, false, "project/applyPreset"),
      setCaptionStyle: (captionStyleId) =>
        set({ captionStyleId }, false, "project/setCaptionStyle"),

      /* ---- timeline ---- */
      tracks: defaultTracks,
      clips: [],
      playheadMs: 0,
      zoom: 80,
      setPlayhead: (ms) => set({ playheadMs: Math.max(0, ms) }, false, "timeline/playhead"),
      setZoom: (zoom) =>
        set({ zoom: Math.min(400, Math.max(20, zoom)) }, false, "timeline/zoom"),
      addClip: (clip) =>
        set((s) => ({ clips: [...s.clips, clip] }), false, "timeline/addClip"),
      moveClip: (clipId, startMs, trackId) =>
        set(
          (s) => ({
            clips: s.clips.map((c) =>
              c.id === clipId
                ? { ...c, startMs: Math.max(0, startMs), trackId: trackId ?? c.trackId }
                : c,
            ),
          }),
          false,
          "timeline/moveClip",
        ),
      removeClip: (clipId) =>
        set(
          (s) => ({ clips: s.clips.filter((c) => c.id !== clipId) }),
          false,
          "timeline/removeClip",
        ),

      /* ---- ai ---- */
      hooks: [],
      captions: [],
      scenes: [],
      voiceover: null,
      isGenerating: false,
      generationError: null,
      setHooks: (hooks) => set({ hooks }, false, "ai/setHooks"),
      toggleHook: (hookId) =>
        set(
          (s) => ({
            hooks: s.hooks.map((h) =>
              h.id === hookId ? { ...h, accepted: !h.accepted } : h,
            ),
          }),
          false,
          "ai/toggleHook",
        ),
      setCaptions: (captions) => set({ captions }, false, "ai/setCaptions"),
      setScenes: (scenes) => set({ scenes }, false, "ai/setScenes"),
      setVoiceover: (voiceover) => set({ voiceover }, false, "ai/setVoiceover"),
      setGenerating: (isGenerating) => set({ isGenerating }, false, "ai/setGenerating"),
      setGenerationError: (generationError) =>
        set({ generationError }, false, "ai/setGenerationError"),

      /* ---- audio ---- */
      audioTracks: defaultTracks,
      masterVolume: 0.85,
      isPlaying: false,
      setMasterVolume: (v) =>
        set({ masterVolume: clamp01(v) }, false, "audio/master"),
      setTrackVolume: (trackId, v) =>
        set(
          (s) => ({
            audioTracks: s.audioTracks.map((t) =>
              t.id === trackId ? { ...t, volume: clamp01(v) } : t,
            ),
          }),
          false,
          "audio/trackVolume",
        ),
      toggleMute: (trackId) =>
        set(
          (s) => ({
            audioTracks: s.audioTracks.map((t) =>
              t.id === trackId ? { ...t, muted: !t.muted } : t,
            ),
          }),
          false,
          "audio/toggleMute",
        ),
      toggleSolo: (trackId) =>
        set(
          (s) => ({
            audioTracks: s.audioTracks.map((t) =>
              t.id === trackId ? { ...t, solo: !t.solo } : t,
            ),
          }),
          false,
          "audio/toggleSolo",
        ),
      setPlaying: (isPlaying) => set({ isPlaying }, false, "audio/setPlaying"),

      /* ---- ui ---- */
      sidebarOpen: true,
      aiDrawerOpen: false,
      activePanel: null,
      toggleSidebar: () =>
        set((s) => ({ sidebarOpen: !s.sidebarOpen }), false, "ui/toggleSidebar"),
      setSidebar: (sidebarOpen) => set({ sidebarOpen }, false, "ui/setSidebar"),
      toggleAIDrawer: () =>
        set((s) => ({ aiDrawerOpen: !s.aiDrawerOpen }), false, "ui/toggleAIDrawer"),
      setAIDrawer: (aiDrawerOpen) => set({ aiDrawerOpen }, false, "ui/setAIDrawer"),
      setActivePanel: (activePanel) => set({ activePanel }, false, "ui/setActivePanel"),
    }),
    { name: "aura-studio" },
  ),
);

function clamp01(v: number): number {
  return Math.min(1, Math.max(0, v));
}
