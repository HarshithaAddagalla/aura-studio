"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { PlayerRef } from "@remotion/player";
import { useStudioStore } from "@/store/studioStore";
import { moodById } from "@/lib/data/moods";
import { platformById } from "@/lib/data/platforms";
import { presetById } from "@/lib/presets";
import { FPS } from "@/lib/remotion/constants";
import type { ReelCompositionProps } from "@/lib/remotion/types";
import { formatTimecode } from "@/lib/utils";
import { Shimmer } from "@/components/ui/Shimmer";
import { PreviewPlayer } from "./PreviewPlayer";
import {
  FullscreenIcon,
  MuteIcon,
  PauseIcon,
  PlayIcon,
  RewindIcon,
  VolumeIcon,
} from "@/components/ui/icons";

export function StudioPreview() {
  const playerRef = useRef<PlayerRef>(null);
  const [playing, setPlaying] = useState(false);
  const [frame, setFrame] = useState(0);
  const [muted, setMuted] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const name = useStudioStore((s) => s.name);
  const media = useStudioStore((s) => s.media);
  const mood = useStudioStore((s) => s.mood);
  const platform = useStudioStore((s) => s.platform);
  const durationSeconds = useStudioStore((s) => s.durationSeconds);
  const captions = useStudioStore((s) => s.captions);
  const hooks = useStudioStore((s) => s.hooks);
  const presetId = useStudioStore((s) => s.presetId);
  const captionStyleId = useStudioStore((s) => s.captionStyleId);
  const setPlaying2 = useStudioStore((s) => s.setPlaying);

  const moodMeta = moodById[mood];
  const platformMeta = platformById[platform];
  const preset = presetId ? presetById[presetId] : null;
  const durationInFrames = Math.max(1, durationSeconds * FPS);

  const acceptedHook = hooks.find((h) => h.accepted);

  // an applied preset takes over the grade/accent/caption defaults
  const grade = preset?.colorGrade.css ?? moodMeta.grade;
  const accent = preset?.palette[0] ?? moodMeta.accent;
  // explicit caption choice wins, then the preset's pairing, then a default
  const defaultCaptionStyle =
    captionStyleId ?? preset?.captionStyleId ?? "CinematicSerif";
  const letterbox = preset
    ? preset.id === "cinematic-documentary" || preset.id === "old-money"
    : mood === "cinematic" || mood === "old-money";

  const inputProps: ReelCompositionProps = useMemo(
    () => ({
      projectName: name,
      media,
      captions,
      moodGrade: grade,
      moodAccent: accent,
      captionStyleId: captionStyleId ?? captions[0]?.styleId ?? defaultCaptionStyle,
      hookText: acceptedHook?.text ?? "Direct the reel the algorithm remembers",
      letterbox,
      durationSeconds,
    }),
    [name, media, captions, grade, accent, captionStyleId, defaultCaptionStyle, acceptedHook, letterbox, durationSeconds],
  );

  // sync player events → local state
  useEffect(() => {
    const player = playerRef.current;
    if (!player) return;
    const onFrame = (e: { detail: { frame: number } }) => setFrame(e.detail.frame);
    const onPlay = () => {
      setPlaying(true);
      setPlaying2(true);
    };
    const onPause = () => {
      setPlaying(false);
      setPlaying2(false);
    };
    player.addEventListener("frameupdate", onFrame);
    player.addEventListener("play", onPlay);
    player.addEventListener("pause", onPause);
    return () => {
      player.removeEventListener("frameupdate", onFrame);
      player.removeEventListener("play", onPlay);
      player.removeEventListener("pause", onPause);
    };
    // rebind once the player has mounted
  }, [setPlaying2, mounted]);

  const toggle = useCallback(() => {
    playerRef.current?.toggle();
  }, []);

  const restart = useCallback(() => {
    playerRef.current?.seekTo(0);
  }, []);

  const toggleMute = useCallback(() => {
    setMuted((m) => {
      const next = !m;
      if (next) playerRef.current?.mute();
      else playerRef.current?.unmute();
      return next;
    });
  }, []);

  const fullscreen = useCallback(() => {
    playerRef.current?.requestFullscreen();
  }, []);

  const seekToRatio = useCallback(
    (ratio: number) => {
      const clamped = Math.min(1, Math.max(0, ratio));
      playerRef.current?.seekTo(Math.round(clamped * (durationInFrames - 1)));
    },
    [durationInFrames],
  );

  const progress = frame / Math.max(1, durationInFrames - 1);
  const currentMs = (frame / FPS) * 1000;
  const totalMs = durationSeconds * 1000;

  return (
    <div className="flex h-full flex-col">
      {/* frame */}
      <div className="relative flex flex-1 items-center justify-center overflow-hidden p-4 sm:p-8">
        {/* ambient glow behind the device */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background: `radial-gradient(40% 40% at 50% 45%, ${accent}22 0%, rgba(8,8,8,0) 70%)`,
          }}
        />
        <div
          className="relative aspect-[9/16] h-full max-h-[68vh] overflow-hidden rounded-xl ring-1 ring-hairline shadow-card"
          style={{ boxShadow: `0 30px 80px -30px ${accent}55` }}
        >
          {mounted ? (
            <PreviewPlayer
              ref={playerRef}
              inputProps={inputProps}
              durationInFrames={durationInFrames}
            />
          ) : (
            <Shimmer rounded="lg" className="h-full w-full" />
          )}
          {/* platform safe-zone hint */}
          <span className="pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 rounded-pill bg-bg/60 px-2.5 py-1 font-mono text-[9px] uppercase tracking-wider text-text-secondary backdrop-blur">
            {platformMeta.handle} · {platformMeta.aspect}
          </span>
        </div>
      </div>

      {/* controls + timeline */}
      <div className="border-t border-hairline bg-surface/60 px-4 py-4 sm:px-6">
        {/* timeline */}
        <Scrubber
          progress={progress}
          media={media}
          onSeek={seekToRatio}
        />

        <div className="mt-3 flex items-center gap-4">
          <span className="font-mono text-xs tabular-nums text-text-secondary">
            {formatTimecode(currentMs)}
            <span className="text-text-muted"> / {formatTimecode(totalMs)}</span>
          </span>

          <div className="mx-auto flex items-center gap-2">
            <ControlButton label="Restart" onClick={restart}>
              <RewindIcon className="h-5 w-5" />
            </ControlButton>
            <button
              type="button"
              onClick={toggle}
              aria-label={playing ? "Pause" : "Play"}
              className="focus-aura grid h-12 w-12 place-items-center rounded-pill bg-gradient-aura text-bg shadow-glow transition-transform duration-base hover:scale-105 active:scale-95"
            >
              {playing ? (
                <PauseIcon className="h-5 w-5" />
              ) : (
                <PlayIcon className="h-5 w-5 translate-x-0.5" />
              )}
            </button>
            <ControlButton label={muted ? "Unmute" : "Mute"} onClick={toggleMute}>
              {muted ? <MuteIcon className="h-5 w-5" /> : <VolumeIcon className="h-5 w-5" />}
            </ControlButton>
          </div>

          <ControlButton label="Fullscreen" onClick={fullscreen}>
            <FullscreenIcon className="h-5 w-5" />
          </ControlButton>
        </div>
      </div>
    </div>
  );
}

function ControlButton({
  children,
  label,
  onClick,
}: {
  children: React.ReactNode;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="focus-aura grid h-10 w-10 place-items-center rounded-pill text-text-secondary transition-colors duration-base hover:bg-card hover:text-text-primary active:scale-95"
    >
      {children}
    </button>
  );
}

function Scrubber({
  progress,
  media,
  onSeek,
}: {
  progress: number;
  media: { id: string; url: string; type: string; thumbnailUrl?: string }[];
  onSeek: (ratio: number) => void;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [dragging, setDragging] = useState(false);

  const seekFromEvent = useCallback(
    (clientX: number) => {
      const el = trackRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      onSeek((clientX - rect.left) / rect.width);
    },
    [onSeek],
  );

  useEffect(() => {
    if (!dragging) return;
    const move = (e: PointerEvent) => seekFromEvent(e.clientX);
    const up = () => setDragging(false);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
    };
  }, [dragging, seekFromEvent]);

  return (
    <div
      ref={trackRef}
      role="slider"
      aria-label="Timeline"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(progress * 100)}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") onSeek(progress + 0.02);
        if (e.key === "ArrowLeft") onSeek(progress - 0.02);
      }}
      onPointerDown={(e) => {
        setDragging(true);
        seekFromEvent(e.clientX);
      }}
      className="focus-aura group relative h-12 cursor-pointer overflow-hidden rounded-md ring-1 ring-hairline"
    >
      {/* thumbnail filmstrip */}
      <div className="absolute inset-0 flex">
        {media.length === 0 ? (
          <div className="h-full w-full bg-gradient-to-r from-card to-surface" />
        ) : (
          media.map((m) => (
            <div key={m.id} className="relative h-full flex-1 border-r border-bg/40 last:border-r-0">
              {m.type === "video" ? (
                <video src={m.url} muted preload="metadata" className="h-full w-full object-cover opacity-70" />
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={m.thumbnailUrl ?? m.url} alt="" className="h-full w-full object-cover opacity-70" />
              )}
            </div>
          ))
        )}
      </div>

      {/* played overlay */}
      <div
        className="absolute inset-y-0 left-0 bg-gradient-to-r from-gold/25 to-violet/25 mix-blend-screen"
        style={{ width: `${progress * 100}%` }}
      />

      {/* playhead */}
      <div
        className="absolute inset-y-0 w-0.5 bg-gold shadow-glow"
        style={{ left: `${progress * 100}%` }}
      >
        <span className="absolute -top-0.5 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-pill bg-gold" />
      </div>
    </div>
  );
}
