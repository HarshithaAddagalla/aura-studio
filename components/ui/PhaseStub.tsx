"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { GradientButton } from "./GradientButton";
import { ArrowRightIcon } from "./icons";

interface PhaseStubProps {
  phase: string;
  title: string;
  description: string;
  /** upcoming capabilities, shown as a checklist */
  features: string[];
}

/**
 * Cinematic placeholder for routes whose full feature lands in a later phase.
 * Keeps shell navigation coherent without shipping lorem-ipsum filler.
 */
export function PhaseStub({ phase, title, description, features }: PhaseStubProps) {
  return (
    <section className="relative mx-auto flex min-h-[calc(100vh-72px)] max-w-3xl flex-col items-center justify-center px-6 text-center">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(50% 40% at 50% 35%, rgba(139,92,246,0.10) 0%, rgba(8,8,8,0) 70%)",
        }}
      />

      <motion.span
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="rounded-pill border border-hairline bg-card px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.35em] text-gold"
      >
        {phase}
      </motion.span>

      <motion.h1
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.08 }}
        className="mt-6 font-display text-5xl font-light text-text-primary sm:text-6xl"
      >
        {title}
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.16 }}
        className="mt-5 max-w-xl font-body text-base leading-relaxed text-text-secondary"
      >
        {description}
      </motion.p>

      <motion.ul
        initial="hidden"
        animate="show"
        variants={{
          hidden: {},
          show: { transition: { staggerChildren: 0.08, delayChildren: 0.24 } },
        }}
        className="mt-10 grid w-full max-w-md gap-3 text-left"
      >
        {features.map((f) => (
          <motion.li
            key={f}
            variants={{
              hidden: { opacity: 0, x: -12 },
              show: { opacity: 1, x: 0 },
            }}
            className="flex items-center gap-3 rounded-md border border-hairline bg-card px-4 py-3"
          >
            <span className="grid h-6 w-6 shrink-0 place-items-center rounded-pill bg-gradient-aura text-bg">
              <ArrowRightIcon className="h-3.5 w-3.5" />
            </span>
            <span className="font-body text-sm text-text-primary">{f}</span>
          </motion.li>
        ))}
      </motion.ul>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-10"
      >
        <Link href="/" className="focus-aura inline-block">
          <GradientButton variant="outline">
            Back to studio
            <ArrowRightIcon className="h-4 w-4" />
          </GradientButton>
        </Link>
      </motion.div>
    </section>
  );
}
