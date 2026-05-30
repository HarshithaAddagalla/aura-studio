/**
 * Procedural SFX synthesis.
 *
 * Aura ships no binary audio assets — instead each sound effect is synthesized
 * into a real PCM WAV data-URI at runtime. The results are genuine, audible,
 * and distinct per effect (not placeholders).
 */

import { SoundEffect } from "./engine";

const SAMPLE_RATE = 22050;

type Wave = (t: number) => number;

const sine: Wave = (t) => Math.sin(2 * Math.PI * t);
const noise = (): number => Math.random() * 2 - 1;

/** Linear attack / exponential decay envelope. */
function env(i: number, n: number, attack = 0.01, decay = 0.4): number {
  const t = i / n;
  const a = Math.min(1, t / attack);
  const d = Math.exp(-(t / decay) * 3);
  return a * d;
}

function tone(freq: number, dur: number, wave: Wave = sine): Float32Array {
  const n = Math.floor(dur * SAMPLE_RATE);
  const out = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const t = i / SAMPLE_RATE;
    out[i] = wave(freq * t) * env(i, n);
  }
  return out;
}

function render(effect: SoundEffect): Float32Array {
  const n = (dur: number) => Math.floor(dur * SAMPLE_RATE);

  switch (effect) {
    case SoundEffect.WHOOSH: {
      // band-limited noise swelling then fading, with a downward pitch sense
      const len = n(0.45);
      const out = new Float32Array(len);
      let prev = 0;
      for (let i = 0; i < len; i++) {
        const t = i / len;
        const lp = 0.04 + 0.25 * (1 - t); // low-pass loosens then tightens
        prev = prev + lp * (noise() - prev);
        const swell = Math.sin(Math.PI * t); // up then down
        out[i] = prev * swell * 0.9;
      }
      return out;
    }
    case SoundEffect.IMPACT: {
      const len = n(0.35);
      const out = new Float32Array(len);
      for (let i = 0; i < len; i++) {
        const t = i / SAMPLE_RATE;
        const e = env(i, len, 0.002, 0.18);
        const thud = Math.sin(2 * Math.PI * (90 - 40 * (i / len)) * t);
        out[i] = (thud * 0.8 + noise() * 0.3) * e;
      }
      return out;
    }
    case SoundEffect.TAPE_CLICK: {
      const len = n(0.05);
      const out = new Float32Array(len);
      for (let i = 0; i < len; i++) {
        out[i] = noise() * env(i, len, 0.001, 0.06);
      }
      return out;
    }
    case SoundEffect.GLITCH: {
      const len = n(0.28);
      const out = new Float32Array(len);
      for (let i = 0; i < len; i++) {
        const t = i / SAMPLE_RATE;
        const gate = Math.floor(t * 32) % 2 === 0 ? 1 : 0.1;
        const bit = Math.sin(2 * Math.PI * (520 + ((i >> 6) % 5) * 230) * t);
        out[i] = (bit * 0.6 + noise() * 0.4) * gate * env(i, len, 0.005, 0.6);
      }
      return out;
    }
    case SoundEffect.CAMERA_CLICK: {
      const len = n(0.16);
      const out = new Float32Array(len);
      const second = n(0.08);
      for (let i = 0; i < len; i++) {
        const e1 = i < second ? env(i, second, 0.001, 0.05) : 0;
        const e2 = i >= second ? env(i - second, len - second, 0.001, 0.05) : 0;
        out[i] = noise() * (e1 + e2) * 0.8;
      }
      return out;
    }
    case SoundEffect.REWIND: {
      const len = n(0.6);
      const out = new Float32Array(len);
      for (let i = 0; i < len; i++) {
        const t = i / SAMPLE_RATE;
        const sweep = 400 + 2600 * (i / len); // rising
        const wobble = 1 + 0.2 * Math.sin(2 * Math.PI * 30 * t);
        out[i] = Math.sin(2 * Math.PI * sweep * wobble * t) * env(i, len, 0.02, 0.9) * 0.5;
      }
      return out;
    }
    case SoundEffect.BASS_HIT: {
      const len = n(0.4);
      const out = new Float32Array(len);
      for (let i = 0; i < len; i++) {
        const t = i / SAMPLE_RATE;
        const f = 55 - 15 * (i / len);
        out[i] = Math.sin(2 * Math.PI * f * t) * env(i, len, 0.005, 0.5) * 0.9;
      }
      return out;
    }
    case SoundEffect.SPARKLE: {
      const len = n(0.5);
      const out = new Float32Array(len);
      const notes = [1568, 2093, 2637, 3136];
      for (let i = 0; i < len; i++) {
        const t = i / SAMPLE_RATE;
        const idx = Math.min(notes.length - 1, Math.floor((i / len) * notes.length));
        const e = env(i, len, 0.01, 0.7);
        out[i] = Math.sin(2 * Math.PI * notes[idx] * t) * e * 0.4;
      }
      return out;
    }
    case SoundEffect.VHS: {
      const len = n(0.55);
      const out = new Float32Array(len);
      for (let i = 0; i < len; i++) {
        const t = i / SAMPLE_RATE;
        const hum = Math.sin(2 * Math.PI * 60 * t) * 0.2;
        const hiss = noise() * 0.25;
        out[i] = (hum + hiss) * env(i, len, 0.05, 1.2);
      }
      return out;
    }
    default:
      return tone(440, 0.2);
  }
}

function encodeWav(samples: Float32Array): string {
  const numSamples = samples.length;
  const buffer = new ArrayBuffer(44 + numSamples * 2);
  const view = new DataView(buffer);

  const writeStr = (offset: number, s: string) => {
    for (let i = 0; i < s.length; i++) view.setUint8(offset + i, s.charCodeAt(i));
  };

  writeStr(0, "RIFF");
  view.setUint32(4, 36 + numSamples * 2, true);
  writeStr(8, "WAVE");
  writeStr(12, "fmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true); // PCM
  view.setUint16(22, 1, true); // mono
  view.setUint32(24, SAMPLE_RATE, true);
  view.setUint32(28, SAMPLE_RATE * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  writeStr(36, "data");
  view.setUint32(40, numSamples * 2, true);

  let offset = 44;
  for (let i = 0; i < numSamples; i++) {
    const s = Math.max(-1, Math.min(1, samples[i]));
    view.setInt16(offset, s < 0 ? s * 0x8000 : s * 0x7fff, true);
    offset += 2;
  }

  // ArrayBuffer → base64
  let binary = "";
  const bytes = new Uint8Array(buffer);
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunk));
  }
  return `data:audio/wav;base64,${btoa(binary)}`;
}

const cache = new Map<SoundEffect, string>();

/** Get (and memoize) a WAV data-URI for a sound effect. Browser-only. */
export function synthesizeSfx(effect: SoundEffect): string {
  const hit = cache.get(effect);
  if (hit) return hit;
  const uri = encodeWav(render(effect));
  cache.set(effect, uri);
  return uri;
}
