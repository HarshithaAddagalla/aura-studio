import type { PresetId } from "@/lib/types";

/**
 * PresetConfig — the contract for an Aura aesthetic system.
 *
 * The required shape follows the product spec; a few display-only fields
 * (`palette`, `fontLabel`, `sfxLabel`) are added so the gallery can render
 * a color palette and human-readable labels without re-deriving them.
 */
export interface PresetConfig {
  id: PresetId;
  name: string;
  description: string;
  colorGrade: {
    /** optional LUT file the export pipeline can apply */
    lut?: string;
    /** live CSS filter used by the preview composition */
    css: string;
  };
  typography: {
    /** CSS font-family value (uses the loaded next/font variables) */
    font: string;
    /** human label for the font, shown on the card */
    fontLabel: string;
    /** style descriptor (weight / case / treatment) */
    style: string;
    /** caption/typography animation name */
    animation: string;
  };
  transitions: string[];
  soundProfile: {
    ambience: string;
    sfx: string[];
    /** short label for the dominant sonic texture */
    sfxLabel: string;
  };
  motionLanguage: {
    /** 1 = neutral, <1 slower/heavier, >1 faster/snappier */
    speed: number;
    easing: string;
  };
  thumbnailGradient: string;
  /** swatches surfaced on the card */
  palette: string[];
  /** the caption style id this preset pairs with (Phase 4) */
  captionStyleId: string;
}

export const presets: PresetConfig[] = [
  {
    id: "old-money",
    name: "Old Money",
    description:
      "Quiet luxury. Composed framing, warm film stock, and the confidence to never announce itself.",
    colorGrade: {
      lut: "old-money.cube",
      css: "sepia(0.12) contrast(1.05) saturate(0.9) brightness(1.0)",
    },
    typography: {
      font: "var(--font-display)",
      fontLabel: "Cormorant Garamond",
      style: "Light italic · wide tracking",
      animation: "fade-up",
    },
    transitions: ["slow cross-dissolve", "match cut", "hold on detail"],
    soundProfile: {
      ambience: "distant string quartet",
      sfx: ["clinking crystal", "linen rustle", "fountain"],
      sfxLabel: "Strings & crystal",
    },
    motionLanguage: { speed: 0.8, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
    thumbnailGradient: "linear-gradient(135deg, #C9A96E 0%, #4A3F2A 130%)",
    palette: ["#C9A96E", "#E8DCC0", "#4A3F2A", "#161616"],
    captionStyleId: "LuxuryEditorial",
  },
  {
    id: "dreamcore",
    name: "Dreamcore",
    description:
      "A half-remembered dream. Pastel glow, floating motion, and edges that melt into light.",
    colorGrade: {
      css: "saturate(1.25) brightness(1.08) contrast(0.95)",
    },
    typography: {
      font: "var(--font-body)",
      fontLabel: "Inter",
      style: "Medium · airy spacing",
      animation: "float",
    },
    transitions: ["light leak", "blur morph", "whip pan"],
    soundProfile: {
      ambience: "reverb-drenched synth pad",
      sfx: ["chimes", "reversed cymbal", "vinyl warmth"],
      sfxLabel: "Dream pads",
    },
    motionLanguage: { speed: 0.9, easing: "cubic-bezier(0.45, 0, 0.55, 1)" },
    thumbnailGradient: "linear-gradient(135deg, #8B5CF6 0%, #06B6D4 120%)",
    palette: ["#C7B6FF", "#8B5CF6", "#06B6D4", "#DCE7FF"],
    captionStyleId: "Dreamcore",
  },
  {
    id: "dark-feminine",
    name: "Dark Feminine",
    description:
      "Sharp, sultry, in control. High contrast shadow, violet undertones, and a confident downbeat cut.",
    colorGrade: {
      lut: "dark-feminine.cube",
      css: "contrast(1.15) saturate(0.85) brightness(0.9)",
    },
    typography: {
      font: "var(--font-display)",
      fontLabel: "Cormorant Garamond",
      style: "Thin italic serif",
      animation: "typewriter",
    },
    transitions: ["hard cut on beat", "shadow wipe", "flash frame"],
    soundProfile: {
      ambience: "smoky downtempo bass",
      sfx: ["heel click", "lighter flick", "bass hit"],
      sfxLabel: "Sultry bass",
    },
    motionLanguage: { speed: 1.1, easing: "cubic-bezier(0.65, 0, 0.35, 1)" },
    thumbnailGradient: "linear-gradient(135deg, #161616 0%, #8B5CF6 150%)",
    palette: ["#C77DFF", "#8B5CF6", "#2A1B3D", "#F4C4E0"],
    captionStyleId: "DarkFeminine",
  },
  {
    id: "film-diary",
    name: "Film Diary",
    description:
      "Handheld intimacy. 35mm grain, honest light, and the unposed texture of a life being lived.",
    colorGrade: {
      lut: "kodak-portra.cube",
      css: "sepia(0.08) contrast(1.02) saturate(1.08) brightness(1.02)",
    },
    typography: {
      font: "var(--font-mono)",
      fontLabel: "JetBrains Mono",
      style: "Mono · date-stamp",
      animation: "keystroke",
    },
    transitions: ["jump cut", "light flare", "handheld whip"],
    soundProfile: {
      ambience: "room tone & birdsong",
      sfx: ["shutter", "film advance", "footsteps"],
      sfxLabel: "Room tone",
    },
    motionLanguage: { speed: 1.0, easing: "cubic-bezier(0.3, 0, 0.2, 1)" },
    thumbnailGradient: "linear-gradient(135deg, #D8C29A 0%, #6E5B3E 120%)",
    palette: ["#E0C9A6", "#A8865A", "#6E5B3E", "#2A2218"],
    captionStyleId: "DocumentarySubtitle",
  },
  {
    id: "luxury-creator",
    name: "Luxury Creator",
    description:
      "Editorial polish for the personal brand. Crisp highlights, gold accents, and magazine-grade type.",
    colorGrade: {
      css: "contrast(1.08) saturate(1.05) brightness(1.04)",
    },
    typography: {
      font: "var(--font-display)",
      fontLabel: "Cormorant Garamond",
      style: "Semibold · editorial",
      animation: "fade-up",
    },
    transitions: ["clean cut", "elegant slide", "logo sting"],
    soundProfile: {
      ambience: "polished lofi groove",
      sfx: ["sparkle", "whoosh", "camera click"],
      sfxLabel: "Polished lofi",
    },
    motionLanguage: { speed: 1.05, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
    thumbnailGradient: "linear-gradient(135deg, #C9A96E 0%, #8B5CF6 95%)",
    palette: ["#C9A96E", "#F5F0E8", "#8B5CF6", "#161616"],
    captionStyleId: "AppleMinimal",
  },
  {
    id: "vhs-memory",
    name: "VHS Memory",
    description:
      "Be kind, rewind. Tape grain, chromatic bleed, tracking glitches, and the warmth of a found cassette.",
    colorGrade: {
      lut: "vhs-1987.cube",
      css: "contrast(1.2) saturate(1.3) hue-rotate(-6deg) brightness(0.95)",
    },
    typography: {
      font: "var(--font-mono)",
      fontLabel: "JetBrains Mono",
      style: "Phosphor · all caps",
      animation: "flicker",
    },
    transitions: ["tracking glitch", "tape stop", "rewind streak"],
    soundProfile: {
      ambience: "tape hiss & hum",
      sfx: ["VHS click", "rewind", "static burst"],
      sfxLabel: "Tape hiss",
    },
    motionLanguage: { speed: 1.2, easing: "steps(6, end)" },
    thumbnailGradient: "linear-gradient(135deg, #06B6D4 0%, #161616 120%)",
    palette: ["#7CFFB2", "#06B6D4", "#E0556A", "#1A1A1A"],
    captionStyleId: "VHSCaption",
  },
  {
    id: "cinematic-documentary",
    name: "Cinematic Documentary",
    description:
      "Anamorphic gravitas. Teal-and-orange grade, deliberate pacing, and interview-grade restraint.",
    colorGrade: {
      lut: "teal-orange.cube",
      css: "contrast(1.12) saturate(1.0) brightness(0.98)",
    },
    typography: {
      font: "var(--font-display)",
      fontLabel: "Cormorant Garamond",
      style: "Regular · lower-third",
      animation: "slide-in",
    },
    transitions: ["L-cut", "slow push-in", "letterbox reveal"],
    soundProfile: {
      ambience: "swelling orchestral bed",
      sfx: ["deep boom", "paper", "ambient wind"],
      sfxLabel: "Orchestral bed",
    },
    motionLanguage: { speed: 0.85, easing: "cubic-bezier(0.16, 1, 0.3, 1)" },
    thumbnailGradient: "linear-gradient(135deg, #C9A96E 0%, #06506B 130%)",
    palette: ["#E0A85A", "#0E3A4A", "#06B6D4", "#0F0F0F"],
    captionStyleId: "CinematicSerif",
  },
  {
    id: "anime-edit",
    name: "Anime Edit",
    description:
      "AMV energy. Crushed blacks, neon rim light, speed lines, and impact frames that hit on the beat.",
    colorGrade: {
      css: "contrast(1.35) saturate(1.5) brightness(1.02)",
    },
    typography: {
      font: "var(--font-body)",
      fontLabel: "Inter",
      style: "Black · outlined impact",
      animation: "scale-in",
    },
    transitions: ["impact zoom", "speed lines", "RGB shake"],
    soundProfile: {
      ambience: "phonk / hard bass",
      sfx: ["impact", "glitch", "bass hit"],
      sfxLabel: "Phonk impact",
    },
    motionLanguage: { speed: 1.4, easing: "cubic-bezier(0.5, 0, 0.1, 1)" },
    thumbnailGradient: "linear-gradient(135deg, #FF2D78 0%, #06B6D4 130%)",
    palette: ["#FF2D78", "#06B6D4", "#8B5CF6", "#080808"],
    captionStyleId: "AnimeCaption",
  },
  {
    id: "retro-luxury",
    name: "Retro Luxury",
    description:
      "70s opulence. Amber haze, brass tones, soft bloom, and a groove that never goes out of style.",
    colorGrade: {
      lut: "kodachrome-70.cube",
      css: "sepia(0.2) contrast(1.05) saturate(1.2) brightness(1.02)",
    },
    typography: {
      font: "var(--font-display)",
      fontLabel: "Cormorant Garamond",
      style: "Medium · gold foil",
      animation: "fade-up",
    },
    transitions: ["film burn", "iris wipe", "groovy slide"],
    soundProfile: {
      ambience: "warm disco strings",
      sfx: ["vinyl crackle", "rimshot", "shimmer"],
      sfxLabel: "Disco warmth",
    },
    motionLanguage: { speed: 0.95, easing: "cubic-bezier(0.34, 1.2, 0.64, 1)" },
    thumbnailGradient: "linear-gradient(135deg, #E0A85A 0%, #7A3B1E 120%)",
    palette: ["#E0A85A", "#C9742E", "#7A3B1E", "#2A1A10"],
    captionStyleId: "RetroTypewriter",
  },
  {
    id: "nostalgic-storytelling",
    name: "Nostalgic Storytelling",
    description:
      "The ache of remembering. Faded warmth, soft focus, and pacing that lets each memory breathe.",
    colorGrade: {
      css: "sepia(0.24) contrast(0.96) saturate(1.04) brightness(1.03)",
    },
    typography: {
      font: "var(--font-display)",
      fontLabel: "Cormorant Garamond",
      style: "Light · gentle italic",
      animation: "fade-up",
    },
    transitions: ["soft dissolve", "memory blur", "slow fade"],
    soundProfile: {
      ambience: "felt piano & rain",
      sfx: ["page turn", "distant thunder", "music box"],
      sfxLabel: "Felt piano",
    },
    motionLanguage: { speed: 0.75, easing: "cubic-bezier(0.25, 0.8, 0.4, 1)" },
    thumbnailGradient: "linear-gradient(135deg, #D8A77A 0%, #5E4A6B 130%)",
    palette: ["#E8C4A0", "#D8A77A", "#5E4A6B", "#211A26"],
    captionStyleId: "RetroTypewriter",
  },
];

export const presetById: Record<PresetId, PresetConfig> = presets.reduce(
  (acc, p) => {
    acc[p.id] = p;
    return acc;
  },
  {} as Record<PresetId, PresetConfig>,
);

export function getPreset(id: PresetId): PresetConfig {
  return presetById[id];
}
