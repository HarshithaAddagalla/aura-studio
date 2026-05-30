"use client";

import { useRef } from "react";
import { useRouter } from "next/navigation";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { motion } from "framer-motion";
import { ParticleField } from "@/components/three/ParticleField";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { GradientButton } from "@/components/ui/GradientButton";
import { ArrowRightIcon, PlayIcon } from "@/components/ui/icons";

const HEADLINE_TOP = "Direct the reel";
const HEADLINE_BOTTOM = "the algorithm remembers";

export function Hero() {
  const router = useRouter();
  const scopeRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce) {
        gsap.set("[data-hero-anim]", { opacity: 1, y: 0 });
        gsap.set(".hero-letter", { opacity: 1, y: 0, rotateX: 0 });
        return;
      }

      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
      tl.from(".hero-eyebrow", { opacity: 0, y: 16, duration: 0.6 })
        .from(
          ".hero-letter",
          {
            opacity: 0,
            yPercent: 120,
            rotateX: -90,
            stagger: 0.028,
            duration: 0.9,
          },
          "-=0.2",
        )
        .from(
          ".hero-sub",
          { opacity: 0, y: 20, duration: 0.7 },
          "-=0.5",
        )
        .from(
          ".hero-cta",
          { opacity: 0, y: 20, stagger: 0.12, duration: 0.6 },
          "-=0.4",
        )
        .from(
          ".hero-stat",
          { opacity: 0, y: 14, stagger: 0.1, duration: 0.5 },
          "-=0.3",
        );
    },
    { scope: scopeRef },
  );

  return (
    <section
      ref={scopeRef}
      className="relative isolate flex min-h-[calc(100vh-72px)] flex-col items-center justify-center overflow-hidden px-6 text-center"
    >
      {/* three.js particle field */}
      <ParticleField className="opacity-80" />

      {/* radial vignette + glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(60% 50% at 50% 40%, rgba(201,169,110,0.10) 0%, rgba(8,8,8,0) 70%), radial-gradient(40% 40% at 70% 70%, rgba(139,92,246,0.10) 0%, rgba(8,8,8,0) 70%)",
        }}
      />

      <span className="hero-eyebrow font-mono text-xs uppercase tracking-[0.45em] text-gold">
        AI Cinematic Studio
      </span>

      <h1 className="mt-6 max-w-5xl font-display text-5xl font-light leading-[0.95] text-text-primary sm:text-7xl lg:text-[6.5rem]">
        <span className="block [perspective:800px]">
          <AnimatedLine text={HEADLINE_TOP} />
        </span>
        <span className="mt-1 block text-gradient-aura [perspective:800px]">
          <AnimatedLine text={HEADLINE_BOTTOM} />
        </span>
      </h1>

      <p className="hero-sub mt-7 max-w-xl font-body text-base leading-relaxed text-text-secondary sm:text-lg">
        Upload your footage. Choose a mood. Aura writes the hook, scores the cut,
        grades the color, and narrates it — in the time it takes to scroll one feed.
      </p>

      <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
        <div className="hero-cta">
          <MagneticButton
            ariaLabel="Create your reel"
            onClick={() => router.push("/studio/new")}
          >
            Create your reel
            <ArrowRightIcon className="h-4 w-4" />
          </MagneticButton>
        </div>
        <div className="hero-cta">
          <GradientButton variant="outline" size="md" aria-label="Watch the showreel">
            <PlayIcon className="h-3.5 w-3.5 text-gold" />
            Watch showreel
          </GradientButton>
        </div>
      </div>

      {/* stat row */}
      <motion.dl className="mt-16 grid grid-cols-3 gap-10 sm:gap-16">
        {[
          { v: "10", l: "Aesthetic presets" },
          { v: "9", l: "Caption styles" },
          { v: "4K", l: "Render pipeline" },
        ].map((s) => (
          <div key={s.l} className="hero-stat text-center">
            <dt className="font-display text-4xl text-text-primary">{s.v}</dt>
            <dd className="mt-1 font-mono text-[10px] uppercase tracking-[0.25em] text-text-muted">
              {s.l}
            </dd>
          </div>
        ))}
      </motion.dl>

      {/* scroll cue */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2">
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="h-9 w-5 rounded-pill border border-hairline"
        >
          <motion.span
            animate={{ y: [4, 14, 4], opacity: [1, 0.2, 1] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            className="mx-auto mt-1 block h-1.5 w-1 rounded-pill bg-gold"
          />
        </motion.div>
      </div>
    </section>
  );
}

/** Splits a line into per-letter spans for GSAP stagger. */
function AnimatedLine({ text }: { text: string }) {
  return (
    <>
      {text.split("").map((char, i) => (
        <span
          key={`${char}-${i}`}
          className="hero-letter inline-block [transform-origin:center_bottom]"
          aria-hidden
        >
          {char === " " ? "\u00A0" : char}
        </span>
      ))}
      <span className="sr-only">{text}</span>
    </>
  );
}
