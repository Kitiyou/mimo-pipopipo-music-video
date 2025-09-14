import { Composition } from "remotion";
import { MusicVideo } from "./components/music-video";
import { FPS, HEIGHT, VIDEO_DURATION_FRAME, WIDTH } from "./constant";

export const MimoPipopipo = () => {
  return (
    <Composition
      id="mimo-pipopipo"
      component={MusicVideo}
      fps={FPS}
      durationInFrames={VIDEO_DURATION_FRAME}
      width={WIDTH}
      height={HEIGHT}
    />
  );
};
