import type { Metadata } from "next";
import { PhaseStub } from "@/components/ui/PhaseStub";

export const metadata: Metadata = { title: "Settings" };

export default function SettingsPage() {
  return (
    <PhaseStub
      phase="Settings"
      title="Your studio, your way"
      description="Account, plan, render credits, API keys, and export defaults. Authentication and billing are wired through Supabase in a later pass."
      features={[
        "Supabase auth + profile",
        "Plan & render-credit usage",
        "Claude & ElevenLabs API keys",
        "Default platform & export presets",
      ]}
    />
  );
}
