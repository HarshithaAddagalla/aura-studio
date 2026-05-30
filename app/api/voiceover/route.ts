import type { NextRequest } from "next/server";
import { fail, parseJson } from "@/lib/api/respond";

export const runtime = "nodejs";

interface VoiceoverBody {
  text: string;
  voiceId?: string;
  voiceName?: string;
}

/**
 * POST /api/voiceover → ElevenLabs narration.
 *
 * When ELEVENLABS_API_KEY is present this proxies ElevenLabs text-to-speech
 * and streams back audio/mpeg. Otherwise it returns a 501 with a clear hint
 * so the client can surface a cinematic "configure your key" state.
 */
export async function POST(req: NextRequest) {
  const body = await parseJson<VoiceoverBody>(req);
  if (!body || typeof body.text !== "string" || body.text.trim().length === 0) {
    return fail("Expected { text: string }.", "invalid_body");
  }

  const apiKey = process.env.ELEVENLABS_API_KEY;
  const voiceId = body.voiceId ?? process.env.ELEVENLABS_VOICE_ID ?? "21m00Tcm4TlvDq8ikWAM";

  if (!apiKey) {
    return fail(
      "ElevenLabs API key not configured. Add ELEVENLABS_API_KEY to .env.local.",
      "voiceover_not_configured",
      501,
    );
  }

  try {
    const res = await fetch(
      `https://api.elevenlabs.io/v1/text-to-speech/${voiceId}`,
      {
        method: "POST",
        headers: {
          "xi-api-key": apiKey,
          "Content-Type": "application/json",
          Accept: "audio/mpeg",
        },
        body: JSON.stringify({
          text: body.text,
          model_id: "eleven_multilingual_v2",
          voice_settings: { stability: 0.5, similarity_boost: 0.75 },
        }),
      },
    );

    if (!res.ok) {
      const detail = await res.text();
      return fail(`ElevenLabs error: ${detail.slice(0, 200)}`, "voiceover_failed", 502);
    }

    const audio = await res.arrayBuffer();
    return new Response(audio, {
      status: 200,
      headers: {
        "Content-Type": "audio/mpeg",
        "Cache-Control": "no-store",
      },
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return fail(`Voiceover request failed: ${message}`, "voiceover_failed", 502);
  }
}
