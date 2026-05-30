import type { Metadata, Viewport } from "next";
import { fontVariables } from "@/lib/fonts";
import { AppShell } from "@/components/shell/AppShell";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Aura Studio — Cinematic AI Reel Creation",
    template: "%s · Aura Studio",
  },
  description:
    "Aura Studio is an immersive AI creator studio for cinematic Reels, TikToks, and Shorts. Direct, score, and grade viral content with AI.",
  keywords: [
    "AI video editor",
    "Instagram Reels",
    "TikTok",
    "cinematic",
    "reel generator",
  ],
};

export const viewport: Viewport = {
  themeColor: "#080808",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={fontVariables}>
      <body className="font-body antialiased">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
