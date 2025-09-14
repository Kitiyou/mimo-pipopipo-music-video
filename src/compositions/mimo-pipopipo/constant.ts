export const WIDTH = 1920;
export const HEIGHT = 1080;

export const FPS = 30;
export const BPM = 230;

export const AUDIO_OFFSET_BEAT = 20 * 4;
export const AUDIO_TRIM_BEAT = 16.5 * 4;
export const VIDEO_END_BEAT = 49.5 * 4;
export const VIDEO_DURATION_FRAME = Math.floor(
  ((AUDIO_OFFSET_BEAT - AUDIO_TRIM_BEAT + VIDEO_END_BEAT) * FPS * 60) / BPM,
);
export const BG_VIDEO_TRIM_S = 138.35;

export const SECTION_START_BAR = [0, 16, 24, 32];
