"use client";

import { useEffect } from "react";
import { Howler } from "howler";
import { useStudioStore } from "@/store/studioStore";
import { useSfx } from "@/lib/audio/useSfx";
import { sfxLibrary, SoundEffect, sfxById } from "@/lib/audio/engine";
import type { Clip } from "@/lib/types";
import { Waveform } from "./Waveform";
import { TrackLane, DND_MIME } from "./TrackLane";
import { PauseIcon, PlayIcon, VolumeIcon } from "@/components/ui/icons";

export function AudioMixer() {
  const tracks = useStudioStore((s) => s.audioTracks);
  const clips = useStudioStore((s) => s.clips);
  const masterVolume = useStudioStore((s) => s.masterVolume);
  const isPlaying = useStudioStore((s) => s.isPlaying);
  const durationSeconds = useStudioStore((s) => s.durationSeconds);

  const setMasterVolume = useStudioStore((s) => s.setMasterVolume);
  const setTrackVolume = useStudioStore((s) => s.setTrackVolume);
  const toggleMute = useStudioStore((s) => s.toggleMute);
  const toggleSolo = useStudioStore((s) => s.toggleSolo);
  const setPlaying = useStudioStore((s) => s.setPlaying);
  const addClip = useStudioStore((s) => s.addClip);
  const removeClip = useStudioStore((s) => s.removeClip);

  const playSfx = useSfx();
  const durationMs = durationSeconds * 1000;
  const soloActive = tracks.some((t) => t.solo);

  useEffect(() => {
    Howler.volume(masterVolume);
  }, [masterVolume]);

  function handleDrop(trackId: string, effectId: string, startMs: number) {
    const meta = sfxById[effectId as SoundEffect];
    if (!meta) return;
    const clip: Clip = {
      id: `clip-${crypto.randomUUID()}`,
      trackId,
      label: meta.label,
      startMs: Math.round(startMs),
      durationMs: meta.durationMs,
      color: meta.color,
    };
    addClip(clip);
    playSfx(meta.id, 0.7);
  }

  return (
    <div className="flex flex-col">
      {/* master transport */}
      <div className="flex items-center gap-4 border-b border-hairline bg-card/60 px-4 py-3">
        <button
          type="button"
          onClick={() => setPlaying(!isPlaying)}
          aria-label={isPlaying ? "Stop" : "Play"}
          className="focus-aura grid h-11 w-11 place-items-center rounded-pill bg-gradient-aura text-bg shadow-glow transition-transform duration-base hover:scale-105 active:scale-95"
        >
          {isPlaying ? <PauseIcon className="h-5 w-5" /> : <PlayIcon className="h-5 w-5 translate-x-0.5" />}
        </button>

        <div className="hidden h-10 flex-1 items-center sm:flex">
          <Waveform seed={99} bars={72} color="#C9A96E" playing={isPlaying} height={40} />
        </div>

        <div className="flex items-center gap-2">
          <VolumeIcon className="h-4 w-4 text-text-secondary" />
          <input
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={masterVolume}
            onChange={(e) => setMasterVolume(Number(e.target.value))}
            aria-label="Master volume"
            className="h-1 w-28 cursor-pointer appearance-none rounded-pill bg-hairline accent-gold"
          />
          <span className="w-8 text-right font-mono text-xs tabular-nums text-text-muted">
            {Math.round(masterVolume * 100)}
          </span>
        </div>
      </div>

      {/* lanes */}
      <div>
        {tracks.map((track) => (
          <TrackLane
            key={track.id}
            track={track}
            clips={clips.filter((c) => c.trackId === track.id)}
            durationMs={durationMs}
            dimmed={soloActive && !track.solo}
            onVolume={(v) => setTrackVolume(track.id, v)}
            onMute={() => toggleMute(track.id)}
            onSolo={() => toggleSolo(track.id)}
            onDropSfx={(effectId, startMs) => handleDrop(track.id, effectId, startMs)}
            onRemoveClip={removeClip}
          />
        ))}
      </div>

      {/* SFX palette */}
      <div className="border-t border-hairline px-4 py-4">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="font-mono text-[10px] uppercase tracking-[0.3em] text-text-muted">
            Sound effects
          </h3>
          <span className="font-body text-[11px] text-text-muted">
            Drag onto a lane · click to preview
          </span>
        </div>
        <div className="flex flex-wrap gap-2">
          {sfxLibrary.map((sfx) => (
            <button
              key={sfx.id}
              type="button"
              draggable
              onDragStart={(e) => {
                e.dataTransfer.setData(DND_MIME, sfx.id);
                e.dataTransfer.effectAllowed = "copy";
              }}
              onClick={() => playSfx(sfx.id)}
              className="focus-aura group flex cursor-grab items-center gap-2 rounded-pill border border-hairline bg-card px-3 py-2 transition-colors duration-base hover:border-gold/40 active:scale-95 active:cursor-grabbing"
            >
              <span
                className="h-2 w-2 rounded-pill transition-transform duration-base group-hover:scale-125"
                style={{ backgroundColor: sfx.color }}
              />
              <span className="font-body text-xs font-medium text-text-primary">
                {sfx.label}
              </span>
              <span className="font-mono text-[9px] uppercase tracking-wider text-text-muted">
                {sfx.hint}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
