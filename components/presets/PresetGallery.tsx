"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { presets, type PresetConfig } from "@/lib/presets";
import { useStudioStore } from "@/store/studioStore";
import { PresetCard } from "./PresetCard";
import { ArrowRightIcon, CheckIcon } from "@/components/ui/icons";

export function PresetGallery() {
  const router = useRouter();
  const presetId = useStudioStore((s) => s.presetId);
  const applyPreset = useStudioStore((s) => s.applyPreset);
  const projectId = useStudioStore((s) => s.id);
  const [toast, setToast] = useState<PresetConfig | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (toastTimer.current) clearTimeout(toastTimer.current);
    };
  }, []);

  function handleApply(preset: PresetConfig) {
    applyPreset(preset.id);
    setToast(preset);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 4000);
  }

  return (
    <div className="relative">
      {/* cinematic header */}
      <header className="relative overflow-hidden border-b border-hairline px-6 py-16 text-center sm:py-24">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background:
              "radial-gradient(60% 50% at 50% 0%, rgba(201,169,110,0.12) 0%, rgba(8,8,8,0) 70%), radial-gradient(40% 40% at 80% 100%, rgba(139,92,246,0.10) 0%, rgba(8,8,8,0) 70%)",
          }}
        />
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-mono text-xs uppercase tracking-[0.45em] text-gold"
        >
          Aesthetic Systems
        </motion.span>
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08 }}
          className="mx-auto mt-5 max-w-3xl font-display text-5xl font-light leading-[1.02] text-text-primary sm:text-7xl"
        >
          Ten worlds. <span className="text-gradient-aura">One reel.</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.16 }}
          className="mx-auto mt-5 max-w-xl font-body text-base leading-relaxed text-text-secondary"
        >
          Each preset is a complete aesthetic system — color grade, typography,
          motion language, and sound profile. Hover to feel it. Apply to wear it.
        </motion.p>
      </header>

      {/* grid */}
      <div className="mx-auto max-w-[1400px] px-6 py-12">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {presets.map((preset, i) => (
            <PresetCard
              key={preset.id}
              preset={preset}
              active={presetId === preset.id}
              onApply={handleApply}
              index={i}
            />
          ))}
        </div>
      </div>

      {/* apply toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 40, x: "-50%" }}
            animate={{ opacity: 1, y: 0, x: "-50%" }}
            exit={{ opacity: 0, y: 40, x: "-50%" }}
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
            className="glass fixed bottom-8 left-1/2 z-50 flex items-center gap-4 rounded-pill border border-gold/30 py-2.5 pl-3 pr-2.5 shadow-glow"
          >
            <span className="grid h-8 w-8 place-items-center rounded-pill bg-gradient-aura">
              <CheckIcon className="h-4 w-4 text-bg" />
            </span>
            <p className="font-body text-sm text-text-primary">
              <span className="font-semibold text-gold">{toast.name}</span> applied
              {!projectId && " — open a project to see it live"}
            </p>
            <button
              type="button"
              onClick={() =>
                router.push(projectId ? `/studio/${projectId}` : "/studio/new")
              }
              className="focus-aura flex items-center gap-1.5 rounded-pill bg-gradient-aura px-4 py-2 font-body text-xs font-semibold text-bg transition-transform duration-base hover:scale-105 active:scale-95"
            >
              Open studio
              <ArrowRightIcon className="h-3.5 w-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
