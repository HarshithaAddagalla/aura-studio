"use client";

import {
  AbsoluteFill,
  Img,
  OffthreadVideo,
  Sequence,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import type { AICaption, MediaAsset } from "@/lib/types";
import type { ReelCompositionProps } from "./types";
import { FPS, msToFrames } from "./constants";

export function ReelComposition({
  projectName,
  media,
  captions,
  moodGrade,
  moodAccent,
  captionStyleId,
  hookText,
  letterbox,
  durationSeconds,
}: ReelCompositionProps) {
  const { durationInFrames } = useVideoConfig();
  const totalFrames = durationInFrames || durationSeconds * FPS;

  return (
    <AbsoluteFill style={{ backgroundColor: "#080808" }}>
      {/* graded visual layer */}
      <AbsoluteFill style={{ filter: moodGrade }}>
        {media.length === 0 ? (
          <GradientBackdrop accent={moodAccent} />
        ) : (
          <MediaSequence media={media} totalFrames={totalFrames} />
        )}
      </AbsoluteFill>

      {/* vignette */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(70% 60% at 50% 45%, rgba(0,0,0,0) 40%, rgba(0,0,0,0.55) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* letterbox bars */}
      {letterbox && (
        <>
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              height: "8%",
              background: "#080808",
            }}
          />
          <div
            style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              right: 0,
              height: "8%",
              background: "#080808",
            }}
          />
        </>
      )}

      {/* opening hook overlay */}
      {hookText ? <HookOverlay text={hookText} accent={moodAccent} /> : null}

      {/* captions */}
      {captions.map((caption) => (
        <Sequence
          key={caption.id}
          from={msToFrames(caption.startMs)}
          durationInFrames={Math.max(1, msToFrames(caption.durationMs))}
        >
          <CaptionLayer caption={caption} styleId={captionStyleId} accent={moodAccent} />
        </Sequence>
      ))}

      {/* watermark / project name */}
      <div
        style={{
          position: "absolute",
          top: letterbox ? "10%" : "4%",
          left: "6%",
          fontFamily: "var(--font-mono)",
          fontSize: 26,
          letterSpacing: 6,
          textTransform: "uppercase",
          color: "rgba(245,240,232,0.55)",
        }}
      >
        {projectName}
      </div>
    </AbsoluteFill>
  );
}

function GradientBackdrop({ accent }: { accent: string }) {
  const frame = useCurrentFrame();
  const shift = interpolate(frame, [0, 240], [0, 100], {
    extrapolateRight: "extend",
  });
  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(${135 + shift * 0.4}deg, #161616 0%, ${accent} 130%)`,
      }}
    >
      <AbsoluteFill
        style={{
          opacity: 0.25,
          backgroundImage:
            "radial-gradient(40% 30% at 30% 20%, rgba(255,255,255,0.18) 0%, rgba(0,0,0,0) 70%)",
          transform: `translateY(${shift * 0.4}px)`,
        }}
      />
    </AbsoluteFill>
  );
}

function MediaSequence({
  media,
  totalFrames,
}: {
  media: MediaAsset[];
  totalFrames: number;
}) {
  const per = Math.max(1, Math.floor(totalFrames / media.length));
  return (
    <>
      {media.map((asset, i) => (
        <Sequence key={asset.id} from={i * per} durationInFrames={per}>
          <MediaItem asset={asset} frames={per} />
        </Sequence>
      ))}
    </>
  );
}

function MediaItem({ asset, frames }: { asset: MediaAsset; frames: number }) {
  const frame = useCurrentFrame();
  // Ken Burns: slow zoom + drift, with fade in/out at edges.
  const scale = interpolate(frame, [0, frames], [1.06, 1.16], {
    extrapolateRight: "clamp",
  });
  const opacity = interpolate(
    frame,
    [0, 10, frames - 10, frames],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const common: React.CSSProperties = {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    transform: `scale(${scale})`,
    opacity,
  };
  return (
    <AbsoluteFill>
      {asset.type === "video" ? (
        <OffthreadVideo src={asset.url} style={common} muted />
      ) : (
        <Img src={asset.thumbnailUrl ?? asset.url} style={common} />
      )}
    </AbsoluteFill>
  );
}

function HookOverlay({ text, accent }: { text: string; accent: string }) {
  const frame = useCurrentFrame();
  const appear = interpolate(frame, [0, 14], [0, 1], {
    extrapolateRight: "clamp",
  });
  const leave = interpolate(frame, [60, 75], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const opacity = Math.min(appear, leave);
  const y = interpolate(frame, [0, 14], [40, 0], { extrapolateRight: "clamp" });
  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        padding: "0 12%",
        opacity,
        transform: `translateY(${y}px)`,
      }}
    >
      <p
        style={{
          fontFamily: "var(--font-display)",
          fontWeight: 500,
          fontSize: 92,
          lineHeight: 1.04,
          textAlign: "center",
          color: "#F5F0E8",
          textShadow: `0 0 40px ${accent}66`,
        }}
      >
        {text}
      </p>
    </AbsoluteFill>
  );
}

interface CaptionStyle {
  fontFamily: string;
  fontSize: number;
  color: string;
  fontStyle: "normal" | "italic";
  weight: number;
  justify: "flex-start" | "center" | "flex-end";
  letterSpacing: number;
  uppercase: boolean;
  background?: string;
  textShadow?: string;
  typewriter?: boolean;
}

function captionStyleFor(styleId: string, accent: string): CaptionStyle {
  switch (styleId) {
    case "LuxuryEditorial":
      return {
        fontFamily: "var(--font-display)",
        fontSize: 60,
        color: "#C9A96E",
        fontStyle: "italic",
        weight: 500,
        justify: "flex-end",
        letterSpacing: 1,
        uppercase: false,
      };
    case "VHSCaption":
      return {
        fontFamily: "var(--font-mono)",
        fontSize: 46,
        color: "#7CFFB2",
        fontStyle: "normal",
        weight: 500,
        justify: "flex-end",
        letterSpacing: 2,
        uppercase: true,
        textShadow: "0 0 12px rgba(124,255,178,0.7)",
      };
    case "DarkFeminine":
      return {
        fontFamily: "var(--font-display)",
        fontSize: 56,
        color: "#F4C4E0",
        fontStyle: "italic",
        weight: 400,
        justify: "center",
        letterSpacing: 1,
        uppercase: false,
        typewriter: true,
      };
    case "Dreamcore":
      return {
        fontFamily: "var(--font-body)",
        fontSize: 52,
        color: "#DCE7FF",
        fontStyle: "normal",
        weight: 500,
        justify: "center",
        letterSpacing: 2,
        uppercase: false,
        textShadow: "0 0 28px rgba(139,92,246,0.8)",
      };
    case "RetroTypewriter":
      return {
        fontFamily: "var(--font-mono)",
        fontSize: 44,
        color: "#F5F0E8",
        fontStyle: "normal",
        weight: 500,
        justify: "flex-end",
        letterSpacing: 1,
        uppercase: false,
        background: "rgba(8,8,8,0.5)",
        typewriter: true,
      };
    case "CinematicSerif":
    default:
      return {
        fontFamily: "var(--font-display)",
        fontSize: 68,
        color: "#F5F0E8",
        fontStyle: "normal",
        weight: 500,
        justify: "center",
        letterSpacing: 1,
        uppercase: false,
        textShadow: `0 4px 30px rgba(0,0,0,0.6), 0 0 40px ${accent}33`,
      };
  }
}

function CaptionLayer({
  caption,
  styleId,
  accent,
}: {
  caption: AICaption;
  styleId: string;
  accent: string;
}) {
  const frame = useCurrentFrame();
  const s = captionStyleFor(styleId, accent);

  const fadeIn = interpolate(frame, [0, 10], [0, 1], {
    extrapolateRight: "clamp",
  });
  const durFrames = Math.max(1, msToFrames(caption.durationMs));
  const fadeOut = interpolate(frame, [durFrames - 10, durFrames], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const opacity = Math.min(fadeIn, fadeOut);
  const y = interpolate(frame, [0, 12], [28, 0], { extrapolateRight: "clamp" });

  const shown = s.typewriter
    ? caption.text.slice(
        0,
        Math.max(0, Math.floor(interpolate(frame, [0, 18], [0, caption.text.length], {
          extrapolateRight: "clamp",
        }))),
      )
    : caption.text;

  return (
    <AbsoluteFill
      style={{
        justifyContent: s.justify,
        alignItems: "center",
        padding: "0 9% 16% 9%",
        opacity,
      }}
    >
      <span
        style={{
          fontFamily: s.fontFamily,
          fontSize: s.fontSize,
          fontStyle: s.fontStyle,
          fontWeight: s.weight,
          color: s.color,
          letterSpacing: s.letterSpacing,
          textTransform: s.uppercase ? "uppercase" : "none",
          textAlign: "center",
          lineHeight: 1.15,
          textShadow: s.textShadow,
          background: s.background,
          padding: s.background ? "10px 22px" : undefined,
          borderRadius: s.background ? 10 : undefined,
          transform: `translateY(${y}px)`,
          maxWidth: "82%",
        }}
      >
        {shown}
      </span>
    </AbsoluteFill>
  );
}
