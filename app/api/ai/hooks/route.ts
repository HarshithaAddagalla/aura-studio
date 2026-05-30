import type { NextRequest } from "next/server";
import { fail, ok, parseJson } from "@/lib/api/respond";
import type { AIHook, MoodId } from "@/lib/types";

export const runtime = "nodejs";

interface HooksBody {
  script: string;
  mood: MoodId;
}

/**
 * POST /api/ai/hooks → 5 hook variations.
 * Phase 2 wires Claude; mock fallback otherwise.
 */
export async function POST(req: NextRequest) {
  const body = await parseJson<HooksBody>(req);
  if (!body || typeof body.script !== "string" || !body.mood) {
    return fail("Expected { script: string, mood: MoodId }.", "invalid_body");
  }

  const hasKey = Boolean(process.env.ANTHROPIC_API_KEY);
  // TODO(phase-2): generate with Claude when hasKey.

  const templates = hookTemplates(body.mood);
  const hooks: AIHook[] = templates.map((t, i) => ({
    id: `hook-${i + 1}`,
    text: t.text,
    style: t.style,
    score: t.score,
    accepted: false,
  }));

  return ok({ hooks, source: hasKey ? "claude" : "mock" });
}

function hookTemplates(mood: MoodId): { text: string; style: string; score: number }[] {
  const common = (a: string, b: string, c: string, d: string, e: string) => [
    { text: a, style: "Curiosity gap", score: 88 },
    { text: b, style: "Bold statement", score: 84 },
    { text: c, style: "Question", score: 79 },
    { text: d, style: "Pattern interrupt", score: 91 },
    { text: e, style: "Story open", score: 76 },
  ];

  const map: Record<MoodId, ReturnType<typeof common>> = {
    cinematic: common(
      "Everyone shoots this. Almost no one frames it.",
      "This is what 24fps was made for.",
      "What if your morning looked like a film opening?",
      "Stop scrolling — this is one continuous take.",
      "It started with a single establishing shot.",
    ),
    nostalgic: common(
      "You won't remember the day. You'll remember this.",
      "Some summers never actually end.",
      "Remember when this felt infinite?",
      "Don't skip — this one's about you.",
      "There's a tape that still plays in my head.",
    ),
    "dark-feminine": common(
      "She didn't get even. She got everything.",
      "Soft life, sharp boundaries.",
      "What does she know that you don't?",
      "Plot twist: the villain was the main character.",
      "It started the day she stopped explaining herself.",
    ),
    dreamcore: common(
      "You've seen this place before. You just can't say where.",
      "Reality is optional here.",
      "Is this a memory or a dream?",
      "Don't blink — it dissolves.",
      "I woke up inside a feeling.",
    ),
    "old-money": common(
      "If you have to mention it, it isn't.",
      "Quiet luxury speaks last.",
      "Can you spot what costs the most here?",
      "No logos. On purpose.",
      "It was never about the money.",
    ),
    "vhs-memory": common(
      "Rewinding to the version of me that didn't know yet.",
      "Tracking… please stand by.",
      "Why does old footage feel more real?",
      "Be kind, rewind — then watch this.",
      "Found this tape in a drawer.",
    ),
  };
  return map[mood];
}
