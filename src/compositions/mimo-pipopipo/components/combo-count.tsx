import { memo } from "react";
import { allBeats } from "../data";
import { fontFamily } from "../font";
import { useBeat } from "../hooks/use-beat";
import { b, binaryFindLastIndex } from "../utils";
import { interpolate } from "remotion";

export const ComboCount = memo(() => {
  const beat = useBeat();

  const index = binaryFindLastIndex(allBeats, (b) => b <= beat);

  if (index < 0) {
    return null;
  }

  const lastNoteBeat = allBeats[index];
  const scale = interpolate(beat - lastNoteBeat, [0, 0.25, 0.5], [1, 0.75, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const inGold = beat >= b(2, 0, 0) && beat <= b(3, 0, 0);
  const textShadow = `0.03em 0.03em 0.03em ${inGold ? "#ffcc33" : "#999999"}`;
  const color = inGold ? "#fff2cc" : "#e6e6e6";

  return (
    <div
      style={{
        position: "absolute",
        top: 36,
        right: 152,
        transform: `translateX(50%) scale(${scale})`,
        textAlign: "center",
        lineHeight: 1.2,
        color,
        fontFamily,
      }}
    >
      <div style={{ fontSize: 120, textShadow }}>{index + 1}</div>
      <div style={{ fontSize: 48, opacity: 0.8, textShadow }}>COMBO</div>
    </div>
  );
});
