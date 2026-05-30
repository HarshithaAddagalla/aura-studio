import type { Metadata } from "next";
import { SoundsStudio } from "@/components/audio/SoundsStudio";

export const metadata: Metadata = {
  title: "Sounds",
  description:
    "Aura's audio engine — a Howler-powered mixer with music, SFX, voiceover, and ambience lanes plus a synthesized sound-effects library.",
};

export default function SoundsPage() {
  return <SoundsStudio />;
}
