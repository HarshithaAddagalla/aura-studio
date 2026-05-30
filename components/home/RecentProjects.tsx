"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { ArrowRightIcon, PlayIcon, PlusIcon } from "@/components/ui/icons";
import {
  platformAspect,
  platformLabel,
  sampleProjects,
} from "@/lib/data/sample-projects";

export function RecentProjects() {
  return (
    <section
      aria-labelledby="recent-heading"
      className="relative mx-auto w-full max-w-7xl px-6 py-20 sm:py-28"
    >
      <div className="mb-10 flex items-end justify-between">
        <div>
          <span className="font-mono text-[10px] uppercase tracking-[0.35em] text-gold">
            Continue editing
          </span>
          <h2
            id="recent-heading"
            className="mt-2 font-display text-4xl font-light text-text-primary sm:text-5xl"
          >
            Recent reels
          </h2>
        </div>
        <Link
          href="/library"
          className="focus-aura group hidden items-center gap-2 font-body text-sm text-text-secondary transition-colors duration-base hover:text-text-primary sm:flex"
        >
          View library
          <ArrowRightIcon className="h-4 w-4 transition-transform duration-base group-hover:translate-x-1" />
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {/* New project tile */}
        <Link href="/studio/new" aria-label="Start a new project" className="focus-aura">
          <GlassCard
            interactive
            className="flex h-full min-h-[260px] flex-col items-center justify-center gap-4 border-dashed"
          >
            <span className="grid h-14 w-14 place-items-center rounded-pill bg-gradient-aura text-bg transition-transform duration-base">
              <PlusIcon className="h-6 w-6" />
            </span>
            <div className="text-center">
              <p className="font-display text-2xl text-text-primary">New reel</p>
              <p className="mt-1 font-body text-sm text-text-secondary">
                Start from a blank timeline
              </p>
            </div>
          </GlassCard>
        </Link>

        {sampleProjects.map((project, i) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: Math.min(i * 0.06, 0.3) }}
          >
            <Link
              href={`/studio/${project.id}`}
              aria-label={`Open ${project.name}`}
              className="focus-aura block"
            >
              <GlassCard interactive className="group h-full p-0">
                {/* thumbnail */}
                <div className="relative aspect-[16/10] overflow-hidden">
                  <div
                    className="absolute inset-0 transition-transform duration-700 ease-aura-out group-hover:scale-110"
                    style={{ background: project.thumbnailGradient }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-bg/80 via-transparent to-transparent" />

                  {/* play affordance */}
                  <span className="absolute inset-0 grid place-items-center opacity-0 transition-opacity duration-base group-hover:opacity-100">
                    <span className="grid h-14 w-14 place-items-center rounded-pill bg-bg/40 backdrop-blur-md ring-1 ring-text-primary/20">
                      <PlayIcon className="h-5 w-5 translate-x-0.5 text-text-primary" />
                    </span>
                  </span>

                  {/* platform + aspect chips */}
                  <div className="absolute left-3 top-3 flex items-center gap-2">
                    <span className="rounded-pill bg-bg/60 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-text-primary backdrop-blur-md">
                      {platformLabel[project.platform]}
                    </span>
                    <span className="rounded-pill bg-bg/60 px-2.5 py-1 font-mono text-[10px] text-text-secondary backdrop-blur-md">
                      {platformAspect[project.platform]}
                    </span>
                  </div>

                  {project.progress === 100 && (
                    <span className="absolute right-3 top-3 rounded-pill bg-success/20 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-success backdrop-blur-md">
                      Ready
                    </span>
                  )}
                </div>

                {/* meta */}
                <div className="p-5">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="truncate font-display text-2xl text-text-primary">
                      {project.name}
                    </h3>
                    <span className="shrink-0 font-mono text-xs text-text-muted">
                      {project.durationSeconds}s
                    </span>
                  </div>
                  <p className="mt-1 font-body text-xs text-text-secondary">
                    {project.updatedAtLabel}
                  </p>

                  {/* progress */}
                  <div className="mt-4 flex items-center gap-3">
                    <div className="h-1 flex-1 overflow-hidden rounded-pill bg-bg">
                      <div
                        className="h-full rounded-pill bg-gradient-aura"
                        style={{ width: `${project.progress}%` }}
                      />
                    </div>
                    <span className="font-mono text-[10px] text-text-muted">
                      {project.progress}%
                    </span>
                  </div>
                </div>
              </GlassCard>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
