"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { Clip, Track } from "@/lib/types";
import { Waveform } from "./Waveform";
import { CloseIcon } from "@/components/ui/icons";

const DND_MIME = "application/aura-sfx";

const trackAccent: Record<Track["type"], string> = {
  music: "#C9A96E",
  sfx: "#8B5CF6",
  voiceover: "#06B6D4",
  ambience: "#7CFFB2",
  video: "#9B9690",
};

export interface TrackLaneProps {
  track: Track;
  clips: Clip[];
  durationMs: number;
  /** any track soloed elsewhere → this lane is dimmed unless it's the soloed one */
  dimmed: boolean;
  onVolume: (v: number) => void;
  onMute: () => void;
  onSolo: () => void;
  onDropSfx: (effectId: string, startMs: number) => void;
  onRemoveClip: (clipId: string) => void;
}

export function TrackLane({
  track,
  clips,
  durationMs,
  dimmed,
  onVolume,
  onMute,
  onSolo,
  onDropSfx,
  onRemoveClip,
}: TrackLaneProps) {
  const [over, setOver] = useState(false);
  const accent = trackAccent[track.type];
  const acceptsDrop = track.type === "sfx" || track.type === "music" || track.type === "ambience";

  function handleDrop(e: React.DragEvent<HTMLDivElement>) {
    e.preventDefault();
    setOver(false);
    const effectId = e.dataTransfer.getData(DND_MIME);
    if (!effectId || !acceptsDrop) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    onDropSfx(effectId, ratio * durationMs);
  }

  return (
    <div
      className={cn(
        "flex items-stretch border-b border-hairline transition-opacity duration-base",
        dimmed && "opacity-40",
      )}
    >
      {/* controls */}
      <div className="flex w-[148px] shrink-0 flex-col justify-center gap-2 border-r border-hairline bg-surface/60 px-3 py-2.5">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 shrink-0 rounded-pill" style={{ backgroundColor: accent }} />
          <span className="truncate font-body text-sm font-medium text-text-primary">
            {track.name}
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={onMute}
            aria-pressed={track.muted}
            aria-label={`${track.muted ? "Unmute" : "Mute"} ${track.name}`}
            className={cn(
              "focus-aura h-6 w-6 rounded-sm font-mono text-[11px] font-bold transition-colors duration-base",
              track.muted
                ? "bg-danger/80 text-bg"
                : "bg-card text-text-secondary hover:text-text-primary",
            )}
          >
            M
          </button>
          <button
            type="button"
            onClick={onSolo}
            aria-pressed={track.solo}
            aria-label={`${track.solo ? "Unsolo" : "Solo"} ${track.name}`}
            className={cn(
              "focus-aura h-6 w-6 rounded-sm font-mono text-[11px] font-bold transition-colors duration-base",
              track.solo ? "bg-gold text-bg" : "bg-card text-text-secondary hover:text-text-primary",
            )}
          >
            S
          </button>
          <input
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={track.volume}
            onChange={(e) => onVolume(Number(e.target.value))}
            aria-label={`${track.name} volume`}
            className="ml-auto h-1 w-full cursor-pointer appearance-none rounded-pill bg-hairline accent-gold"
          />
        </div>
      </div>

      {/* lane */}
      <div
        onDragOver={(e) => {
          if (!acceptsDrop) return;
          e.preventDefault();
          setOver(true);
        }}
        onDragLeave={() => setOver(false)}
        onDrop={handleDrop}
        className={cn(
          "relative h-[68px] flex-1 overflow-hidden",
          over && "ring-2 ring-inset ring-gold",
          !acceptsDrop && "opacity-80",
        )}
      >
        {/* faint baseline waveform */}
        <div className="pointer-events-none absolute inset-0 flex items-center px-1 opacity-25">
          <Waveform
            seed={track.id.length * 13 + track.type.length}
            color={accent}
            height={48}
            playing={false}
          />
        </div>

        {/* grid ticks */}
        <div className="pointer-events-none absolute inset-0 flex">
          {Array.from({ length: 8 }).map((_, i) => (
            <span key={i} className="flex-1 border-r border-hairline/40 last:border-r-0" />
          ))}
        </div>

        {/* clips */}
        <AnimatePresence>
          {clips.map((clip) => (
            <motion.div
              key={clip.id}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85 }}
              className="group absolute top-1/2 flex -translate-y-1/2 items-center overflow-hidden rounded-md border"
              style={{
                left: `${(clip.startMs / durationMs) * 100}%`,
                width: `max(7%, ${(clip.durationMs / durationMs) * 100}%)`,
                height: "70%",
                borderColor: clip.color ?? accent,
                background: `${clip.color ?? accent}26`,
              }}
            >
              <span
                className="ml-1.5 truncate font-mono text-[10px] uppercase tracking-wider"
                style={{ color: clip.color ?? accent }}
              >
                {clip.label}
              </span>
              <button
                type="button"
                onClick={() => onRemoveClip(clip.id)}
                aria-label={`Remove ${clip.label}`}
                className="focus-aura ml-auto mr-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-pill text-text-secondary opacity-0 transition-opacity duration-base hover:text-danger group-hover:opacity-100"
              >
                <CloseIcon className="h-2.5 w-2.5" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>

        {over && acceptsDrop && (
          <span className="pointer-events-none absolute bottom-1 right-2 font-mono text-[9px] uppercase tracking-wider text-gold">
            drop to place
          </span>
        )}
      </div>
    </div>
  );
}

export { DND_MIME };
