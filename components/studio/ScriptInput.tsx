"use client";

import { motion } from "framer-motion";
import { useStudioStore } from "@/store/studioStore";
import { SparkleIcon } from "@/components/ui/icons";

const MAX = 600;

export function ScriptInput({
  onAssist,
  assisting,
}: {
  onAssist: () => void;
  assisting: boolean;
}) {
  const script = useStudioStore((s) => s.script);
  const setScript = useStudioStore((s) => s.setScript);
  const count = script.length;
  const near = count > MAX * 0.85;

  return (
    <div className="rounded-lg border border-hairline bg-card p-4 transition-colors duration-base focus-within:border-violet/40">
      <div className="relative">
        <textarea
          value={script}
          onChange={(e) => setScript(e.target.value.slice(0, MAX))}
          rows={5}
          aria-label="Reel script"
          placeholder="Tell your story… e.g. 'Golden hour over the Amalfi coast. The espresso, the linen, the slow morning that money can't rush.'"
          className="w-full resize-none bg-transparent font-body text-sm leading-relaxed text-text-primary placeholder:text-text-muted focus:outline-none"
        />
      </div>
      <div className="mt-2 flex items-center justify-between">
        <span
          className={`font-mono text-[11px] ${near ? "text-warning" : "text-text-muted"}`}
        >
          {count}/{MAX}
        </span>
        <motion.button
          type="button"
          onClick={onAssist}
          disabled={assisting || script.trim().length < 4}
          whileTap={{ scale: 0.96 }}
          className="focus-aura group inline-flex items-center gap-2 rounded-pill bg-gradient-flux px-3.5 py-1.5 font-body text-xs font-semibold text-bg transition-opacity duration-base hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <SparkleIcon
            className={`h-3.5 w-3.5 ${assisting ? "animate-spin" : "transition-transform duration-base group-hover:rotate-12"}`}
          />
          {assisting ? "Directing…" : "AI assist"}
        </motion.button>
      </div>
    </div>
  );
}
