import type { AICaption, AIHook, AIScene, MoodId } from "@/lib/types";

export interface AnalyzeResult {
  scenes: AIScene[];
  pacing: { summary: string; cutsPerMinute: number };
  hookIdeas: string[];
  captionStyle: string;
  source: "claude" | "mock";
}

export interface HooksResult {
  hooks: AIHook[];
  source: "claude" | "mock";
}

export interface CaptionsResult {
  captions: AICaption[];
  styleId: string;
  source: "claude" | "mock";
}

export class AIClientError extends Error {
  code: string;
  constructor(message: string, code: string) {
    super(message);
    this.name = "AIClientError";
    this.code = code;
  }
}

async function postJson<T>(url: string, body: unknown): Promise<T> {
  let res: Response;
  try {
    res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
  } catch {
    throw new AIClientError("Network request failed. Check your connection.", "network");
  }

  if (!res.ok) {
    let code = "request_failed";
    let message = `Request failed (${res.status}).`;
    try {
      const data = (await res.json()) as { error?: string; code?: string };
      if (data.error) message = data.error;
      if (data.code) code = data.code;
    } catch {
      /* keep defaults */
    }
    throw new AIClientError(message, code);
  }

  return (await res.json()) as T;
}

export function analyzeScript(input: {
  script: string;
  mood: MoodId;
  durationSeconds: number;
}): Promise<AnalyzeResult> {
  return postJson<AnalyzeResult>("/api/ai/analyze", input);
}

export function generateHooks(input: {
  script: string;
  mood: MoodId;
}): Promise<HooksResult> {
  return postJson<HooksResult>("/api/ai/hooks", input);
}

export function generateCaptions(input: {
  script: string;
  mood: MoodId;
  durationSeconds: number;
}): Promise<CaptionsResult> {
  return postJson<CaptionsResult>("/api/ai/captions", input);
}

/** Returns an object URL for the generated narration audio. */
export async function generateVoiceover(input: {
  text: string;
  voiceName?: string;
}): Promise<{ url: string; durationMs?: number }> {
  let res: Response;
  try {
    res = await fetch("/api/voiceover", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(input),
    });
  } catch {
    throw new AIClientError("Network request failed.", "network");
  }

  if (!res.ok) {
    let message = "Voiceover generation failed.";
    let code = "voiceover_failed";
    try {
      const data = (await res.json()) as { error?: string; code?: string };
      if (data.error) message = data.error;
      if (data.code) code = data.code;
    } catch {
      /* keep defaults */
    }
    throw new AIClientError(message, code);
  }

  const blob = await res.blob();
  return { url: URL.createObjectURL(blob) };
}
