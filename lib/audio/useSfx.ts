"use client";

import { useCallback } from "react";
import { getAudioEngine, SoundEffect } from "./engine";
import { synthesizeSfx } from "./synth";

/** Returns a `play(effect)` that lazily synthesizes + plays a sound effect. */
export function useSfx() {
  return useCallback((effect: SoundEffect, volume = 0.8) => {
    const engine = getAudioEngine();
    const id = `sfx:${effect}`;
    if (!engine.has(id)) {
      engine.load(id, synthesizeSfx(effect), { volume });
    } else {
      engine.setVolume(id, volume);
    }
    engine.play(id);
  }, []);
}
