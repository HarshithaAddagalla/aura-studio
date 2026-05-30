"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { useStudioStore } from "@/store/studioStore";
import { useStudioAI } from "@/lib/hooks/useStudioAI";
import { presetById } from "@/lib/presets";
import { ArrowRightIcon } from "@/components/ui/icons";
import { Modal } from "@/components/ui/Modal";
import { CaptionStylePicker } from "@/components/captions/CaptionStylePicker";
import { captionStyles } from "@/components/captions";
import { AudioMixer } from "@/components/audio/AudioMixer";
import { SoundsIcon } from "@/components/ui/icons";
import { ErrorBoundary } from "@/components/ui/ErrorBoundary";
import { MediaDropzone } from "./MediaDropzone";
import { ScriptInput } from "./ScriptInput";
import { MoodSelector } from "./MoodSelector";
import { PlatformSelector } from "./PlatformSelector";
import { DurationSlider } from "./DurationSlider";
import { StudioPreview } from "./StudioPreview";
import { AIDirectorPanel } from "./AIDirectorPanel";

export function StudioWorkspace({ projectId }: { projectId: string }) {
  const setProject = useStudioStore((s) => s.setProject);
  const setName = useStudioStore((s) => s.setName);
  const name = useStudioStore((s) => s.name);
  const presetId = useStudioStore((s) => s.presetId);
  const captionStyleId = useStudioStore((s) => s.captionStyleId);
  const setCaptionStyle = useStudioStore((s) => s.setCaptionStyle);
  const isGenerating = useStudioStore((s) => s.isGenerating);
  const { runDirector } = useStudioAI();
  const activePreset = presetId ? presetById[presetId] : null;
  const activeCaption = captionStyles.find((c) => c.id === captionStyleId);
  const clipCount = useStudioStore((s) => s.clips.length);
  const [captionsOpen, setCaptionsOpen] = useState(false);
  const [mixerOpen, setMixerOpen] = useState(false);

  // hydrate the store with this project's id once
  useEffect(() => {
    const niceName =
      projectId === "new"
        ? "Untitled Reel"
        : projectId
            .replace(/^prj-/, "")
            .split("-")
            .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
            .join(" ");
    setProject({ id: projectId, name: niceName });
  }, [projectId, setProject]);

  return (
    <div className="h-[calc(100vh-72px)] overflow-y-auto lg:overflow-hidden">
      <div className="grid h-full grid-cols-1 lg:grid-cols-[360px_1fr_380px]">
        {/* LEFT — input */}
        <aside className="flex flex-col gap-6 overflow-y-auto border-b border-hairline p-5 lg:border-b-0 lg:border-r">
          <div>
            <label className="mb-2 block font-mono text-[10px] uppercase tracking-[0.3em] text-text-muted">
              Project
            </label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              aria-label="Project name"
              className="w-full rounded-md border border-hairline bg-card px-3 py-2.5 font-display text-xl text-text-primary transition-colors duration-base focus:border-gold/50 focus:outline-none"
            />
          </div>

          <Section label="Aesthetic">
            <Link
              href="/presets"
              className="focus-aura group flex items-center gap-3 rounded-md border border-hairline bg-card p-3 transition-colors duration-base hover:border-gold/40"
            >
              {activePreset ? (
                <>
                  <span
                    className="h-9 w-9 shrink-0 rounded-md ring-1 ring-hairline"
                    style={{ background: activePreset.thumbnailGradient }}
                  />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-display text-base text-text-primary">
                      {activePreset.name}
                    </span>
                    <span className="block font-mono text-[10px] uppercase tracking-wider text-text-muted">
                      {activePreset.soundProfile.sfxLabel}
                    </span>
                  </span>
                </>
              ) : (
                <span className="flex-1 font-body text-sm text-text-secondary">
                  Choose an aesthetic preset
                </span>
              )}
              <ArrowRightIcon className="h-4 w-4 shrink-0 text-text-muted transition-transform duration-base group-hover:translate-x-1" />
            </Link>
          </Section>

          <Section label="Media" hint="Drop footage, photos, or audio">
            <MediaDropzone />
          </Section>

          <Section label="Script" hint="What story are we telling?">
            <ScriptInput onAssist={runDirector} assisting={isGenerating} />
          </Section>

          <Section label="Mood" hint="The emotional grade">
            <MoodSelector />
          </Section>

          <Section label="Captions" hint="9 animated styles">
            <button
              type="button"
              onClick={() => setCaptionsOpen(true)}
              className="focus-aura group flex w-full items-center gap-3 rounded-md border border-hairline bg-card p-3 text-left transition-colors duration-base hover:border-violet/40"
            >
              {activeCaption ? (
                <>
                  <span
                    className="h-9 w-9 shrink-0 rounded-md ring-1 ring-hairline"
                    style={{
                      background: `radial-gradient(circle at 50% 40%, ${activeCaption.swatch}55, #0F0F0F)`,
                    }}
                  />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-body text-sm font-medium text-text-primary">
                      {activeCaption.label}
                    </span>
                    <span className="block font-mono text-[10px] uppercase tracking-wider text-text-muted">
                      {activeCaption.blurb}
                    </span>
                  </span>
                </>
              ) : (
                <span className="flex-1 font-body text-sm text-text-secondary">
                  Choose a caption style
                </span>
              )}
              <ArrowRightIcon className="h-4 w-4 shrink-0 text-text-muted transition-transform duration-base group-hover:translate-x-1" />
            </button>
          </Section>

          <Section label="Platform">
            <PlatformSelector />
          </Section>

          <Section label="Duration">
            <DurationSlider />
          </Section>

          <Section label="Sound" hint="Mixer & SFX">
            <button
              type="button"
              onClick={() => setMixerOpen(true)}
              className="focus-aura group flex w-full items-center gap-3 rounded-md border border-hairline bg-card p-3 text-left transition-colors duration-base hover:border-cyan/40"
            >
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-md bg-gradient-flux">
                <SoundsIcon className="h-4 w-4 text-bg" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-body text-sm font-medium text-text-primary">
                  Open audio mixer
                </span>
                <span className="block font-mono text-[10px] uppercase tracking-wider text-text-muted">
                  {clipCount > 0 ? `${clipCount} clip${clipCount > 1 ? "s" : ""} placed` : "4 lanes · 9 effects"}
                </span>
              </span>
              <ArrowRightIcon className="h-4 w-4 shrink-0 text-text-muted transition-transform duration-base group-hover:translate-x-1" />
            </button>
          </Section>
        </aside>

        {/* CENTER — live preview */}
        <section className="relative min-h-[60vh] bg-bg lg:min-h-0">
          <ErrorBoundary context="Preview engine">
            <StudioPreview />
          </ErrorBoundary>
        </section>

        {/* RIGHT — AI Director */}
        <motion.aside
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex min-h-[70vh] flex-col border-t border-hairline bg-surface/40 lg:min-h-0 lg:border-l lg:border-t-0"
        >
          <ErrorBoundary context="AI Director">
            <AIDirectorPanel />
          </ErrorBoundary>
        </motion.aside>
      </div>

      <Modal
        open={captionsOpen}
        onClose={() => setCaptionsOpen(false)}
        title="Caption styles"
        subtitle="Live previews — pick the voice for your words."
      >
        <CaptionStylePicker
          selected={captionStyleId}
          onSelect={(id) => {
            setCaptionStyle(id);
            setCaptionsOpen(false);
          }}
        />
      </Modal>

      <Modal
        open={mixerOpen}
        onClose={() => setMixerOpen(false)}
        title="Audio mixer"
        subtitle="Layer music, SFX, voiceover & ambience — drag effects onto a lane."
        className="max-w-4xl"
      >
        <div className="-m-6">
          <AudioMixer />
        </div>
      </Modal>
    </div>
  );
}

function Section({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="mb-2.5 flex items-baseline justify-between">
        <h3 className="font-mono text-[10px] uppercase tracking-[0.3em] text-text-muted">
          {label}
        </h3>
        {hint && <span className="font-body text-[11px] text-text-muted">{hint}</span>}
      </div>
      {children}
    </div>
  );
}
