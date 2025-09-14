import { useCurrentFrame } from "remotion";
import { AUDIO_OFFSET_BEAT, AUDIO_TRIM_BEAT, FPS } from "../constant";

export function useBeat() {
  return (
    (useCurrentFrame() * 230) / (60 * FPS) -
    (AUDIO_OFFSET_BEAT - AUDIO_TRIM_BEAT)
  );
}
