export const FPS = 30;
export const COMP_WIDTH = 1080;
export const COMP_HEIGHT = 1920;

export const msToFrames = (ms: number): number => Math.round((ms / 1000) * FPS);
export const secondsToFrames = (s: number): number => Math.round(s * FPS);
