"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useStudioStore } from "@/store/studioStore";
import { CloseIcon, SparkleIcon, ArrowRightIcon } from "@/components/ui/icons";

interface Suggestion {
  id: string;
  title: string;
  body: string;
  tag: string;
}

const seededSuggestions: Suggestion[] = [
  {
    id: "s1",
    title: "Open on the unboxing close-up",
    body: "Lead with the 0.8s macro shot of the clasp — it tested 2.3× higher for 3-second retention on Reels.",
    tag: "Hook",
  },
  {
    id: "s2",
    title: "Cut to the beat at 0:04",
    body: "Your selected track 'Velvet Hours' drops at 4.1s. Snap your second clip there for a satisfying transition.",
    tag: "Pacing",
  },
  {
    id: "s3",
    title: "Caption: warm, editorial",
    body: "Use LuxuryEditorial captions in Cormorant gold — it matches the Old Money preset you applied.",
    tag: "Caption",
  },
];

export function AIAssistantDrawer() {
  const open = useStudioStore((s) => s.aiDrawerOpen);
  const setOpen = useStudioStore((s) => s.setAIDrawer);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            key="ai-scrim"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-40 bg-bg/60 backdrop-blur-sm"
            aria-hidden
          />
          <motion.aside
            key="ai-drawer"
            role="dialog"
            aria-label="AI Director"
            aria-modal="true"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 34 }}
            className="fixed right-0 top-0 z-50 flex h-full w-full flex-col border-l border-hairline bg-surface sm:w-ai-drawer"
          >
            {/* header */}
            <div className="flex items-center justify-between border-b border-hairline px-6 py-5">
              <div className="flex items-center gap-3">
                <span className="grid h-9 w-9 place-items-center rounded-md bg-gradient-flux">
                  <SparkleIcon className="h-5 w-5 text-bg" />
                </span>
                <div>
                  <h2 className="font-display text-xl leading-none text-text-primary">
                    AI Director
                  </h2>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.3em] text-text-muted">
                    Reading your timeline
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close AI Director"
                className="focus-aura grid h-9 w-9 place-items-center rounded-md text-text-secondary transition-colors duration-base hover:bg-card hover:text-text-primary active:scale-95"
              >
                <CloseIcon className="h-5 w-5" />
              </button>
            </div>

            {/* suggestions */}
            <div className="flex-1 space-y-3 overflow-y-auto px-6 py-5">
              {seededSuggestions.map((s, i) => (
                <motion.article
                  key={s.id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 * i + 0.1, duration: 0.4 }}
                  className="group rounded-md border border-hairline bg-card p-4 transition-colors duration-base hover:border-violet/40"
                >
                  <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-violet">
                    {s.tag}
                  </span>
                  <h3 className="mt-2 font-display text-lg leading-snug text-text-primary">
                    {s.title}
                  </h3>
                  <p className="mt-1.5 font-body text-sm leading-relaxed text-text-secondary">
                    {s.body}
                  </p>
                  <div className="mt-3 flex gap-2">
                    <button className="focus-aura rounded-pill bg-gradient-aura px-3 py-1.5 font-body text-xs font-semibold text-bg transition-transform duration-base hover:scale-105 active:scale-95">
                      Apply
                    </button>
                    <button className="focus-aura rounded-pill border border-hairline px-3 py-1.5 font-body text-xs text-text-secondary transition-colors duration-base hover:text-text-primary active:scale-95">
                      Dismiss
                    </button>
                  </div>
                </motion.article>
              ))}
            </div>

            {/* prompt input */}
            <div className="border-t border-hairline p-4">
              <div className="flex items-center gap-2 rounded-pill border border-hairline bg-card px-4 py-2 transition-colors duration-base focus-within:border-violet/50">
                <input
                  type="text"
                  placeholder="Ask the Director anything…"
                  aria-label="Ask the AI Director"
                  className="flex-1 bg-transparent font-body text-sm text-text-primary placeholder:text-text-muted focus:outline-none"
                />
                <button
                  type="button"
                  aria-label="Send"
                  className="focus-aura grid h-8 w-8 place-items-center rounded-pill bg-gradient-flux text-bg transition-transform duration-base hover:scale-105 active:scale-90"
                >
                  <ArrowRightIcon className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
