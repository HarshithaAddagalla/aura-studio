"use client";

import { useEffect, useState } from "react";

/**
 * Reveals `text` character-by-character over `durationMs`.
 * Restarts whenever `replayKey` changes. Respects reduced-motion by
 * revealing the full string immediately.
 */
export function useTypewriter(
  text: string,
  durationMs: number,
  replayKey: number,
): string {
  const [shown, setShown] = useState(text);

  useEffect(() => {
    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || text.length === 0) {
      setShown(text);
      return;
    }

    setShown("");
    const perChar = Math.max(18, durationMs / text.length);
    let i = 0;
    const id = window.setInterval(() => {
      i += 1;
      setShown(text.slice(0, i));
      if (i >= text.length) window.clearInterval(id);
    }, perChar);

    return () => window.clearInterval(id);
  }, [text, durationMs, replayKey]);

  return shown;
}
