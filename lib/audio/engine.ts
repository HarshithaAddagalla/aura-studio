import { Howl } from "howler";

/** The curated Aura sound-effect set. */
export enum SoundEffect {
  WHOOSH = "whoosh",
  IMPACT = "impact",
  TAPE_CLICK = "tape_click",
  GLITCH = "glitch",
  CAMERA_CLICK = "camera_click",
  REWIND = "rewind",
  BASS_HIT = "bass_hit",
  SPARKLE = "sparkle",
  VHS = "vhs",
}

export interface LoadOptions {
  loop?: boolean;
  volume?: number;
  /** audio format hint for data-URIs */
  format?: string[];
}

/**
 * Thin, typed wrapper around Howler that manages a pool of named sounds.
 * Provides load / play / stop / fadeIn / fadeOut plus volume control.
 */
export class AudioEngine {
  private howls = new Map<string, Howl>();

  load(id: string, src: string, opts: LoadOptions = {}): Howl {
    this.unload(id);
    const howl = new Howl({
      src: [src],
      loop: opts.loop ?? false,
      volume: opts.volume ?? 1,
      format: opts.format ?? (src.startsWith("data:") ? ["wav"] : undefined),
      preload: true,
    });
    this.howls.set(id, howl);
    return howl;
  }

  has(id: string): boolean {
    return this.howls.has(id);
  }

  play(id: string): number | undefined {
    return this.howls.get(id)?.play();
  }

  stop(id: string): void {
    this.howls.get(id)?.stop();
  }

  fadeIn(id: string, to = 1, ms = 600): void {
    const howl = this.howls.get(id);
    if (!howl) return;
    howl.volume(0);
    howl.play();
    howl.fade(0, to, ms);
  }

  fadeOut(id: string, ms = 600): void {
    const howl = this.howls.get(id);
    if (!howl) return;
    const current = howl.volume();
    howl.fade(typeof current === "number" ? current : 1, 0, ms);
    howl.once("fade", () => howl.stop());
  }

  setVolume(id: string, volume: number): void {
    this.howls.get(id)?.volume(Math.min(1, Math.max(0, volume)));
  }

  setLoop(id: string, loop: boolean): void {
    this.howls.get(id)?.loop(loop);
  }

  isPlaying(id: string): boolean {
    return this.howls.get(id)?.playing() ?? false;
  }

  stopAll(): void {
    this.howls.forEach((h) => h.stop());
  }

  unload(id: string): void {
    const howl = this.howls.get(id);
    if (howl) {
      howl.unload();
      this.howls.delete(id);
    }
  }

  unloadAll(): void {
    this.howls.forEach((h) => h.unload());
    this.howls.clear();
  }
}

let singleton: AudioEngine | null = null;

/** Lazily-created shared engine (browser only). */
export function getAudioEngine(): AudioEngine {
  if (!singleton) singleton = new AudioEngine();
  return singleton;
}

export interface SfxMeta {
  id: SoundEffect;
  label: string;
  hint: string;
  /** accent color for the chip */
  color: string;
  /** rough clip length in ms when dropped on the timeline */
  durationMs: number;
}

export const sfxLibrary: SfxMeta[] = [
  { id: SoundEffect.WHOOSH, label: "Whoosh", hint: "transition swell", color: "#06B6D4", durationMs: 450 },
  { id: SoundEffect.IMPACT, label: "Impact", hint: "hit accent", color: "#E0556A", durationMs: 350 },
  { id: SoundEffect.TAPE_CLICK, label: "Tape Click", hint: "mechanical tick", color: "#C9A96E", durationMs: 120 },
  { id: SoundEffect.GLITCH, label: "Glitch", hint: "digital stutter", color: "#8B5CF6", durationMs: 280 },
  { id: SoundEffect.CAMERA_CLICK, label: "Camera", hint: "shutter snap", color: "#9B9690", durationMs: 200 },
  { id: SoundEffect.REWIND, label: "Rewind", hint: "rising sweep", color: "#06B6D4", durationMs: 600 },
  { id: SoundEffect.BASS_HIT, label: "Bass Hit", hint: "sub drop", color: "#8B5CF6", durationMs: 400 },
  { id: SoundEffect.SPARKLE, label: "Sparkle", hint: "shimmer up", color: "#C9A96E", durationMs: 500 },
  { id: SoundEffect.VHS, label: "VHS", hint: "tape hiss", color: "#7CFFB2", durationMs: 550 },
];

export const sfxById: Record<SoundEffect, SfxMeta> = sfxLibrary.reduce(
  (acc, s) => {
    acc[s.id] = s;
    return acc;
  },
  {} as Record<SoundEffect, SfxMeta>,
);
