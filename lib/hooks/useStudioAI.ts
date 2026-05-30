"use client";

import { useCallback } from "react";
import { useStudioStore } from "@/store/studioStore";
import {
  AIClientError,
  analyzeScript,
  generateCaptions,
  generateHooks,
  generateVoiceover,
} from "@/lib/ai/client";

function messageFor(err: unknown): string {
  if (err instanceof AIClientError) return err.message;
  if (err instanceof Error) return err.message;
  return "Something interrupted the Director.";
}

export function useStudioAI() {
  const script = useStudioStore((s) => s.script);
  const mood = useStudioStore((s) => s.mood);
  const durationSeconds = useStudioStore((s) => s.durationSeconds);

  const setScenes = useStudioStore((s) => s.setScenes);
  const setHooks = useStudioStore((s) => s.setHooks);
  const setCaptions = useStudioStore((s) => s.setCaptions);
  const setGenerating = useStudioStore((s) => s.setGenerating);
  const setGenerationError = useStudioStore((s) => s.setGenerationError);
  const setVoiceover = useStudioStore((s) => s.setVoiceover);

  const runDirector = useCallback(async () => {
    if (script.trim().length < 4) {
      setGenerationError("Write a few words of script first.");
      return;
    }
    setGenerating(true);
    setGenerationError(null);
    try {
      const [analysis, hooksRes, captionsRes] = await Promise.all([
        analyzeScript({ script, mood, durationSeconds }),
        generateHooks({ script, mood }),
        generateCaptions({ script, mood, durationSeconds }),
      ]);
      setScenes(analysis.scenes);
      setHooks(hooksRes.hooks);
      setCaptions(captionsRes.captions);
    } catch (err) {
      setGenerationError(messageFor(err));
    } finally {
      setGenerating(false);
    }
  }, [
    script,
    mood,
    durationSeconds,
    setScenes,
    setHooks,
    setCaptions,
    setGenerating,
    setGenerationError,
  ]);

  const makeVoiceover = useCallback(
    async (voiceName = "Aura Narrator") => {
      const accepted = useStudioStore.getState().hooks.find((h) => h.accepted);
      const text = [accepted?.text, script].filter(Boolean).join(". ").trim();
      if (text.length < 4) {
        setVoiceover({
          id: "vo",
          voiceName,
          status: "error",
        });
        setGenerationError("Add script or accept a hook before generating voiceover.");
        return;
      }
      setVoiceover({ id: "vo", voiceName, status: "generating" });
      try {
        const { url, durationMs } = await generateVoiceover({ text, voiceName });
        setVoiceover({ id: "vo", voiceName, url, durationMs, status: "ready" });
      } catch (err) {
        setVoiceover({ id: "vo", voiceName, status: "error" });
        setGenerationError(messageFor(err));
      }
    },
    [script, setVoiceover, setGenerationError],
  );

  return { runDirector, makeVoiceover };
}
