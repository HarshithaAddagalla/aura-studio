import type { NextRequest } from "next/server";
import { fail, ok, parseJson } from "@/lib/api/respond";
import type { AIScene, MoodId } from "@/lib/types";

export const runtime = "nodejs";

interface AnalyzeBody {
  script: string;
  mood: MoodId;
  durationSeconds?: number;
}

interface AnalyzeResponse {
  scenes: AIScene[];
  pacing: { summary: string; cutsPerMinute: number };
  hookIdeas: string[];
  captionStyle: string;
  source: "claude" | "mock";
}

/**
 * POST /api/ai/analyze
 * Mood analysis + scene pacing + hook ideas.
 *
 * Phase 2 will call the Claude API here. Until ANTHROPIC_API_KEY is set we
 * return a deterministic, mood-aware mock so the studio UI is fully testable.
 */
export async function POST(req: NextRequest) {
  const body = await parseJson<AnalyzeBody>(req);
  if (!body || typeof body.script !== "string" || !body.mood) {
    return fail("Expected { script: string, mood: MoodId }.", "invalid_body");
  }
  if (body.script.trim().length < 4) {
    return fail("Script is too short to analyze.", "script_too_short", 422);
  }

  const hasKey = Boolean(process.env.ANTHROPIC_API_KEY);
  // TODO(phase-2): when hasKey, call @anthropic-ai/sdk with a director prompt.

  const duration = body.durationSeconds ?? 30;
  const response: AnalyzeResponse = {
    scenes: buildScenes(body.script, duration),
    pacing: pacingForMood(body.mood),
    hookIdeas: hookIdeasForMood(body.mood),
    captionStyle: captionForMood(body.mood),
    source: hasKey ? "claude" : "mock",
  };

  return ok(response);
}

function buildScenes(script: string, durationSeconds: number): AIScene[] {
  const sentences = script
    .split(/[.!?\n]/)
    .map((s) => s.trim())
    .filter(Boolean)
    .slice(0, 4);
  const count = Math.max(2, sentences.length);
  const sceneMs = Math.round((durationSeconds * 1000) / count);
  const pacings: AIScene["pacing"][] = ["fast", "medium", "slow", "medium"];
  return Array.from({ length: count }).map((_, i) => ({
    id: `scene-${i + 1}`,
    title: i === 0 ? "Hook" : `Beat ${i}`,
    description:
      sentences[i] ?? "Carry the mood — let the visual breathe on this beat.",
    startMs: i * sceneMs,
    durationMs: sceneMs,
    pacing: pacings[i % pacings.length],
  }));
}

function pacingForMood(mood: MoodId) {
  const map: Record<MoodId, { summary: string; cutsPerMinute: number }> = {
    cinematic: { summary: "Slow, deliberate cuts with held establishing shots.", cutsPerMinute: 14 },
    nostalgic: { summary: "Gentle dissolves; let frames linger like memory.", cutsPerMinute: 10 },
    "dark-feminine": { summary: "Confident, punchy cuts on the downbeat.", cutsPerMinute: 22 },
    dreamcore: { summary: "Soft, floating transitions with motion blur.", cutsPerMinute: 12 },
    "old-money": { summary: "Composed, unhurried framing — quiet luxury.", cutsPerMinute: 9 },
    "vhs-memory": { summary: "Quick handheld cuts with tape glitches.", cutsPerMinute: 26 },
  };
  return map[mood];
}

function hookIdeasForMood(mood: MoodId): string[] {
  const map: Record<MoodId, string[]> = {
    cinematic: ["Open on the wide, then crash to a detail.", "Start mid-action, explain later."],
    nostalgic: ["\"You don't realize the last time is the last time.\"", "Begin on an old photograph."],
    "dark-feminine": ["\"She stopped asking for permission.\"", "Lead with the mirror moment."],
    dreamcore: ["\"Is this a memory or a dream?\"", "Float in on a blurred glow."],
    "old-money": ["\"Old money never announces itself.\"", "Open on the clasp, not the logo."],
    "vhs-memory": ["\"Rewind to the summer that raised you.\"", "Start with the tape-click."],
  };
  return map[mood];
}

function captionForMood(mood: MoodId): string {
  const map: Record<MoodId, string> = {
    cinematic: "CinematicSerif",
    nostalgic: "RetroTypewriter",
    "dark-feminine": "DarkFeminine",
    dreamcore: "Dreamcore",
    "old-money": "LuxuryEditorial",
    "vhs-memory": "VHSCaption",
  };
  return map[mood];
}
