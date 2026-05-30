import type { Metadata } from "next";
import { PresetGallery } from "@/components/presets/PresetGallery";

export const metadata: Metadata = {
  title: "Presets",
  description:
    "Ten cinematic aesthetic systems — color grade, typography, motion, and sound — applied to your reel in one click.",
};

export default function PresetsPage() {
  return <PresetGallery />;
}
