export type CaptionStyleId =
  | "LuxuryEditorial"
  | "CinematicSerif"
  | "DocumentarySubtitle"
  | "VHSCaption"
  | "AppleMinimal"
  | "AnimeCaption"
  | "DarkFeminine"
  | "Dreamcore"
  | "RetroTypewriter";

export type CaptionAnimation =
  | "fade"
  | "fade-up"
  | "slide-in"
  | "scale-in"
  | "typewriter"
  | "keystroke"
  | "float"
  | "flicker";

export type CaptionPosition =
  | "top"
  | "center"
  | "bottom"
  | "lower-third"
  | "letterbox-bottom";

/** Props every caption component accepts. */
export interface CaptionProps {
  text: string;
  /** override the style's default animation */
  animation?: CaptionAnimation;
  /** total on-screen time in ms (drives typewriter / keystroke pacing) */
  duration?: number;
  /** override the style's default position */
  position?: CaptionPosition;
  /** replay trigger — change to restart the animation */
  replayKey?: number;
  className?: string;
}

/** Props for the generic dispatcher: same as CaptionProps + the style id. */
export interface CaptionDispatchProps extends CaptionProps {
  style: CaptionStyleId;
}

export const positionClass: Record<CaptionPosition, string> = {
  top: "items-start justify-center pt-[8%]",
  center: "items-center justify-center",
  bottom: "items-end justify-center pb-[6%]",
  "lower-third": "items-end justify-center pb-[22%]",
  "letterbox-bottom": "items-end justify-center pb-[11%]",
};
