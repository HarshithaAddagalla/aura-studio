"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { useStudioStore } from "@/store/studioStore";
import { useStudioAI } from "@/lib/hooks/useStudioAI";
import { formatTimecode } from "@/lib/utils";
import { ShimmerText } from "@/components/ui/Shimmer";
import {
  CheckIcon,
  CloseIcon,
  MicIcon,
  SparkleIcon,
} from "@/components/ui/icons";

type Tab = "hooks" | "scenes" | "captions";

export function AIDirectorPanel() {
  const [tab, setTab] = useState<Tab>("hooks");
  const { runDirector, makeVoiceover } = useStudioAI();

  const isGenerating = useStudioStore((s) => s.isGenerating);
  const error = useStudioStore((s) => s.generationError);
  const hooks = useStudioStore((s) => s.hooks);
  const scenes = useStudioStore((s) => s.scenes);
  const captions = useStudioStore((s) => s.captions);
  const voiceover = useStudioStore((s) => s.voiceover);
  const toggleHook = useStudioStore((s) => s.toggleHook);

  const hasResults = hooks.length > 0 || scenes.length > 0 || captions.length > 0;

  return (
    <div className="flex h-full flex-col">
      {/* header */}
      <div className="flex items-center justify-between border-b border-hairline px-5 py-4">
        <div className="flex items-center gap-2.5">
          <span className="grid h-8 w-8 place-items-center rounded-md bg-gradient-flux">
            <SparkleIcon className="h-4 w-4 text-bg" />
          </span>
          <div>
            <h2 className="font-display text-lg leading-none text-text-primary">
              AI Director
            </h2>
            <p className="font-mono text-[9px] uppercase tracking-[0.3em] text-text-muted">
              Powered by Claude
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={runDirector}
          disabled={isGenerating}
          className="focus-aura rounded-pill bg-gradient-aura px-3.5 py-1.5 font-body text-xs font-semibold text-bg transition-transform duration-base hover:scale-105 active:scale-95 disabled:opacity-50"
        >
          {isGenerating ? "Directing…" : hasResults ? "Re-direct" : "Direct"}
        </button>
      </div>

      {/* error */}
      <AnimatePresence>
        {error && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="border-b border-danger/30 bg-danger/10 px-5 py-3"
          >
            <p className="font-body text-xs text-danger">{error}</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* tabs */}
      <div className="flex gap-1 px-5 pt-4">
        {(["hooks", "scenes", "captions"] as Tab[]).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTab(t)}
            className={cn(
              "relative rounded-pill px-3 py-1.5 font-body text-xs capitalize transition-colors duration-base",
              tab === t ? "text-bg" : "text-text-secondary hover:text-text-primary",
            )}
          >
            {tab === t && (
              <motion.span
                layoutId="ai-tab"
                className="absolute inset-0 -z-10 rounded-pill bg-gradient-aura"
                transition={{ type: "spring", stiffness: 400, damping: 32 }}
              />
            )}
            {t}
          </button>
        ))}
      </div>

      {/* body */}
      <div className="flex-1 overflow-y-auto px-5 py-4">
        {isGenerating ? (
          <div className="space-y-4">
            {[0, 1, 2].map((i) => (
              <div key={i} className="rounded-md border border-hairline bg-card p-4">
                <ShimmerText lines={3} />
              </div>
            ))}
          </div>
        ) : !hasResults ? (
          <EmptyState />
        ) : tab === "hooks" ? (
          <div className="space-y-3">
            {hooks.map((h, i) => (
              <motion.article
                key={h.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className={cn(
                  "rounded-md border bg-card p-4 transition-colors duration-base",
                  h.accepted ? "border-gold/60 shadow-glow" : "border-hairline hover:border-violet/40",
                )}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-violet">
                    {h.style}
                  </span>
                  <ScoreBadge score={h.score} />
                </div>
                <p className="mt-2 font-display text-lg leading-snug text-text-primary">
                  {h.text}
                </p>
                <div className="mt-3 flex gap-2">
                  <button
                    type="button"
                    onClick={() => toggleHook(h.id)}
                    className={cn(
                      "focus-aura inline-flex items-center gap-1.5 rounded-pill px-3 py-1.5 font-body text-xs font-semibold transition-transform duration-base active:scale-95",
                      h.accepted
                        ? "bg-gold/15 text-gold"
                        : "bg-gradient-aura text-bg hover:scale-105",
                    )}
                  >
                    {h.accepted ? <CheckIcon className="h-3.5 w-3.5" /> : null}
                    {h.accepted ? "Using this" : "Use hook"}
                  </button>
                  {h.accepted && (
                    <button
                      type="button"
                      onClick={() => toggleHook(h.id)}
                      aria-label="Reject hook"
                      className="focus-aura grid h-7 w-7 place-items-center rounded-pill border border-hairline text-text-secondary transition-colors duration-base hover:text-danger active:scale-95"
                    >
                      <CloseIcon className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </motion.article>
            ))}
          </div>
        ) : tab === "scenes" ? (
          <div className="space-y-3">
            {scenes.map((sc, i) => (
              <motion.article
                key={sc.id}
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="relative rounded-md border border-hairline bg-card p-4 pl-5"
              >
                <span className="absolute left-0 top-3 bottom-3 w-0.5 rounded-pill bg-gradient-aura" />
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-base text-text-primary">{sc.title}</h3>
                  <span className="font-mono text-[10px] text-text-muted">
                    {formatTimecode(sc.startMs)}–{formatTimecode(sc.startMs + sc.durationMs)}
                  </span>
                </div>
                <p className="mt-1.5 font-body text-sm leading-relaxed text-text-secondary">
                  {sc.description}
                </p>
                <span
                  className={cn(
                    "mt-2 inline-block rounded-pill px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider",
                    sc.pacing === "fast"
                      ? "bg-cyan/15 text-cyan"
                      : sc.pacing === "slow"
                        ? "bg-gold/15 text-gold"
                        : "bg-violet/15 text-violet",
                  )}
                >
                  {sc.pacing} pacing
                </span>
              </motion.article>
            ))}
          </div>
        ) : (
          <div className="space-y-2.5">
            {captions.map((c, i) => (
              <motion.div
                key={c.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04 }}
                className="flex items-center gap-3 rounded-md border border-hairline bg-card px-4 py-3"
              >
                <span className="font-mono text-[10px] tabular-nums text-text-muted">
                  {formatTimecode(c.startMs)}
                </span>
                <p className="flex-1 font-body text-sm text-text-primary">{c.text}</p>
              </motion.div>
            ))}
            <p className="pt-1 text-center font-mono text-[10px] uppercase tracking-wider text-text-muted">
              Style · {captions[0]?.styleId}
            </p>
          </div>
        )}
      </div>

      {/* voiceover footer */}
      <div className="border-t border-hairline p-4">
        <VoiceoverBlock
          status={voiceover?.status ?? "idle"}
          url={voiceover?.url}
          onGenerate={() => makeVoiceover()}
        />
      </div>
    </div>
  );
}

function EmptyState() {
  return (
    <div className="flex h-full flex-col items-center justify-center px-4 text-center">
      <span className="grid h-14 w-14 place-items-center rounded-pill bg-card ring-1 ring-hairline">
        <SparkleIcon className="h-6 w-6 text-violet" />
      </span>
      <h3 className="mt-4 font-display text-xl text-text-primary">
        Your Director is ready
      </h3>
      <p className="mt-2 max-w-xs font-body text-sm text-text-secondary">
        Write your script, pick a mood, then hit <span className="text-gold">Direct</span> —
        I&apos;ll return hooks, scene pacing, and styled captions.
      </p>
    </div>
  );
}

function ScoreBadge({ score }: { score: number }) {
  const tone = score >= 88 ? "text-success" : score >= 80 ? "text-gold" : "text-text-secondary";
  return (
    <span className={cn("font-mono text-[11px] font-semibold tabular-nums", tone)}>
      {score}
      <span className="text-text-muted"> viral</span>
    </span>
  );
}

function VoiceoverBlock({
  status,
  url,
  onGenerate,
}: {
  status: "idle" | "generating" | "ready" | "error";
  url?: string;
  onGenerate: () => void;
}) {
  return (
    <div>
      <button
        type="button"
        onClick={onGenerate}
        disabled={status === "generating"}
        className="focus-aura group flex w-full items-center justify-center gap-2 rounded-pill border border-hairline bg-card py-2.5 font-body text-sm font-medium text-text-primary transition-colors duration-base hover:border-cyan/50 active:scale-[0.98] disabled:opacity-60"
      >
        <MicIcon
          className={cn(
            "h-4 w-4 text-cyan",
            status === "generating" && "animate-pulse",
          )}
        />
        {status === "generating"
          ? "Generating voiceover…"
          : status === "ready"
            ? "Regenerate voiceover"
            : "Generate voiceover"}
      </button>
      {status === "ready" && url && (
        <audio controls src={url} className="mt-3 w-full">
          <track kind="captions" />
        </audio>
      )}
      {status === "error" && (
        <p className="mt-2 text-center font-body text-xs text-text-secondary">
          Add your ElevenLabs key in <span className="font-mono text-text-muted">.env.local</span> to enable narration.
        </p>
      )}
    </div>
  );
}
