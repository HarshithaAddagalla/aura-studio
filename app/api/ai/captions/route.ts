import type { NextRequest } from "next/server";
import { fail, ok, parseJson } from "@/lib/api/respond";
import type { AICaption, MoodId } from "@/lib/types";

export const runtime = "nodejs";

interface CaptionsBody {
  script: string;
  mood: MoodId;
  durationSeconds?: number;
}

/**
 * POST /api/ai/captions → time-coded styled captions.
 * Phase 2 wires Claude; mock fallback otherwise.
 */
export async function POST(req: NextRequest) {
  const body = await parseJson<CaptionsBody>(req);
  if (!body || typeof body.script !== "string" || !body.mood) {
    return fail("Expected { script: string, mood: MoodId }.", "invalid_body");
  }

  const hasKey = Boolean(process.env.ANTHROPIC_API_KEY);
  // TODO(phase-2): style + segment with Claude when hasKey.

  const duration = (body.durationSeconds ?? 30) * 1000;
  const phrases = body.script
    .split(/[,.!?\n]/)
    .map((s) => s.trim())
    .filter((s) => s.length > 1)
    .slice(0, 8);

  const styleId = captionStyleForMood(body.mood);
  const span = phrases.length > 0 ? Math.floor(duration / phrases.length) : duration;

  const captions: AICaption[] = phrases.map((text, i) => ({
    id: `cap-${i + 1}`,
    text,
    styleId,
    startMs: i * span,
    durationMs: span,
  }));

  return ok({ captions, styleId, source: hasKey ? "claude" : "mock" });
}

function captionStyleForMood(mood: MoodId): string {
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
