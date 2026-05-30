import type { Metadata } from "next";
import { PhaseStub } from "@/components/ui/PhaseStub";

export const metadata: Metadata = { title: "Library" };

export default function LibraryPage() {
  return (
    <PhaseStub
      phase="Library"
      title="Every reel you've directed"
      description="Your projects and media assets, backed by Supabase storage and realtime sync. Filter by platform, preset, and status; pick up any edit exactly where you left it."
      features={[
        "Project grid with render status",
        "Media asset browser + thumbnails",
        "Supabase realtime sync across devices",
        "Export history with output links",
      ]}
    />
  );
}
