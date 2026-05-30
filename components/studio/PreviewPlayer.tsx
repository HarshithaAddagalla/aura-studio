"use client";

import { forwardRef } from "react";
import { Player, type PlayerRef } from "@remotion/player";
import { ReelComposition } from "@/lib/remotion/ReelComposition";
import { COMP_HEIGHT, COMP_WIDTH, FPS } from "@/lib/remotion/constants";
import type { ReelCompositionProps } from "@/lib/remotion/types";

interface PreviewPlayerProps {
  inputProps: ReelCompositionProps;
  durationInFrames: number;
}

/**
 * Thin wrapper around the Remotion Player so it can be dynamically imported
 * with `ssr: false` (Player touches browser-only APIs).
 */
export const PreviewPlayer = forwardRef<PlayerRef, PreviewPlayerProps>(
  function PreviewPlayer({ inputProps, durationInFrames }, ref) {
    return (
      <Player
        ref={ref}
        component={ReelComposition}
        inputProps={inputProps}
        durationInFrames={Math.max(1, durationInFrames)}
        fps={FPS}
        compositionWidth={COMP_WIDTH}
        compositionHeight={COMP_HEIGHT}
        style={{ width: "100%", height: "100%" }}
        controls={false}
        clickToPlay={false}
        doubleClickToFullscreen
        acknowledgeRemotionLicense
      />
    );
  },
);
