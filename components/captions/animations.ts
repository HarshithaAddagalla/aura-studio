import type { Target, TargetAndTransition, Transition } from "framer-motion";
import type { CaptionAnimation } from "./types";

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

export interface MotionSpec {
  initial: Target;
  animate: TargetAndTransition;
  transition: Transition;
}

/** Map a caption animation name to Framer Motion props. */
export function motionFor(animation: CaptionAnimation): MotionSpec {
  switch (animation) {
    case "fade":
      return {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        transition: { duration: 0.6, ease: EASE_OUT },
      };
    case "slide-in":
      return {
        initial: { opacity: 0, x: -48 },
        animate: { opacity: 1, x: 0 },
        transition: { duration: 0.6, ease: EASE_OUT },
      };
    case "scale-in":
      return {
        initial: { opacity: 0, scale: 0.55 },
        animate: { opacity: 1, scale: 1 },
        transition: { type: "spring", stiffness: 360, damping: 18 },
      };
    case "float":
      return {
        initial: { opacity: 0, y: 16 },
        animate: { opacity: 1, y: [16, -8, 4, -8] },
        transition: {
          opacity: { duration: 0.8, ease: EASE_OUT },
          y: { duration: 6, repeat: Infinity, ease: "easeInOut" },
        },
      };
    case "flicker":
      return {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        transition: { duration: 0.3 },
      };
    case "typewriter":
    case "keystroke":
      return {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        transition: { duration: 0.2 },
      };
    case "fade-up":
    default:
      return {
        initial: { opacity: 0, y: 26 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.6, ease: EASE_OUT },
      };
  }
}
