"use client";

import type { ComponentType } from "react";
import { LuxuryEditorial } from "./LuxuryEditorial";
import { CinematicSerif } from "./CinematicSerif";
import { DocumentarySubtitle } from "./DocumentarySubtitle";
import { VHSCaption } from "./VHSCaption";
import { AppleMinimal } from "./AppleMinimal";
import { AnimeCaption } from "./AnimeCaption";
import { DarkFeminine } from "./DarkFeminine";
import { Dreamcore } from "./Dreamcore";
import { RetroTypewriter } from "./RetroTypewriter";
import type {
  CaptionDispatchProps,
  CaptionProps,
  CaptionStyleId,
} from "./types";

export * from "./types";

/** styleId → caption component */
export const captionRegistry: Record<
  CaptionStyleId,
  ComponentType<CaptionProps>
> = {
  LuxuryEditorial,
  CinematicSerif,
  DocumentarySubtitle,
  VHSCaption,
  AppleMinimal,
  AnimeCaption,
  DarkFeminine,
  Dreamcore,
  RetroTypewriter,
};

/** Generic dispatcher: render any caption by its style id. */
export function Caption({ style, ...rest }: CaptionDispatchProps) {
  const Component = captionRegistry[style] ?? CinematicSerif;
  return <Component {...rest} />;
}

export interface CaptionStyleMeta {
  id: CaptionStyleId;
  label: string;
  blurb: string;
  sample: string;
  /** swatch for the picker tile */
  swatch: string;
}

/** Display metadata + realistic sample lines for the picker. */
export const captionStyles: CaptionStyleMeta[] = [
  {
    id: "LuxuryEditorial",
    label: "Luxury Editorial",
    blurb: "Cormorant gold · fade-up",
    sample: "quiet luxury speaks last",
    swatch: "#C9A96E",
  },
  {
    id: "CinematicSerif",
    label: "Cinematic Serif",
    blurb: "Large serif · slide-in",
    sample: "Some stories deserve a wide shot.",
    swatch: "#F5F0E8",
  },
  {
    id: "DocumentarySubtitle",
    label: "Documentary",
    blurb: "Subtitle slab · fade",
    sample: "— and that's when everything changed.",
    swatch: "#9B9690",
  },
  {
    id: "VHSCaption",
    label: "VHS",
    blurb: "Phosphor green · flicker",
    sample: "PLAY ► REC 1994",
    swatch: "#7CFFB2",
  },
  {
    id: "AppleMinimal",
    label: "Apple Minimal",
    blurb: "Clean sans · center fade",
    sample: "Think different.",
    swatch: "#F5F0E8",
  },
  {
    id: "AnimeCaption",
    label: "Anime Edit",
    blurb: "Outlined impact · scale-in",
    sample: "NANI?!",
    swatch: "#FF2D78",
  },
  {
    id: "DarkFeminine",
    label: "Dark Feminine",
    blurb: "Italic serif · typewriter",
    sample: "she stopped asking permission",
    swatch: "#F4C4E0",
  },
  {
    id: "Dreamcore",
    label: "Dreamcore",
    blurb: "Pastel glow · float",
    sample: "is this a memory or a dream",
    swatch: "#C7B6FF",
  },
  {
    id: "RetroTypewriter",
    label: "Retro Typewriter",
    blurb: "Mono · keystroke",
    sample: "dear diary, today felt infinite",
    swatch: "#C9A96E",
  },
];
