import {
  AbsoluteFill,
  Audio,
  interpolate,
  OffthreadVideo,
  staticFile,
} from "remotion";
import { AUDIO_TRIM_BEAT, BG_VIDEO_TRIM_S, BPM, FPS } from "../constant";
import { MainSvg } from "./main-svg";
import { ComboCount } from "./combo-count";
import { useBeat } from "../hooks/use-beat";
import { b } from "../utils";

export const MusicVideo = () => {
  const audioTrimSeconds = (FPS * AUDIO_TRIM_BEAT * 60) / BPM;

  const beat = useBeat();

  return (
    <>
      <Audio
        src={staticFile("mimo-pipopipo-1.0.wav")}
        trimBefore={audioTrimSeconds}
      />
      <AbsoluteFill style={{ backgroundColor: "#000000" }}>
        <OffthreadVideo
          src={staticFile("/pipopipo.mp4")}
          trimBefore={audioTrimSeconds + FPS * BG_VIDEO_TRIM_S}
          muted
          style={{
            opacity: interpolate(beat, [b(3, 8, 4), b(3, 8, 8)], [0.2, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        />
      </AbsoluteFill>
      <AbsoluteFill
        style={{
          opacity: interpolate(
            beat,
            [b(0, 0, -8), b(0, 0, -4), b(3, 8, 5), b(3, 8, 8)],
            [0, 1, 1, 0],
            {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            },
          ),
        }}
      >
        <MainSvg />
        <ComboCount />
      </AbsoluteFill>
    </>
  );
};
