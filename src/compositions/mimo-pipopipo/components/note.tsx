import React from "react";
import { AnimeValue } from "../types";
import { v } from "../utils";
import { useBeat } from "../hooks/use-beat";
import { fontFamily } from "../font";

interface NoteProps {
  size: AnimeValue<number>;
  ratio?: AnimeValue<number>;
  text?: AnimeValue<string>;
  suffix?: AnimeValue<string>;
  transform?: AnimeValue<string>;
  opacity?: AnimeValue<number>;
  backgroundOpacity?: AnimeValue<number>;
  filter?: AnimeValue<string>;
}
export const Note: React.FC<NoteProps> = ({
  size,
  ratio = 1,
  text,
  suffix,
  transform,
  opacity,
  backgroundOpacity,
  filter,
}) => {
  const beat = useBeat();

  const vSize = v(size, beat);
  const vRatio = v(ratio, beat);
  const vText = v(text, beat);
  const vSuffix = v(suffix, beat);
  const vTransform = v(transform, beat);
  const vOpacity = v(opacity, beat);
  const vBackgroundOpacity = v(backgroundOpacity, beat);
  const vFilter = v(filter, beat);

  const vWidth = vSize * vRatio;
  const vStrokeWidth = 0.03 * vSize;

  return (
    <g
      transform={vTransform}
      opacity={vOpacity}
      style={vFilter ? { filter: vFilter } : undefined}
    >
      {!!(vBackgroundOpacity ?? 1) && (
        <rect
          x={-vWidth / 2 + vStrokeWidth / 2}
          y={-vSize / 2 + vStrokeWidth / 2}
          width={vWidth - vStrokeWidth}
          height={vSize - vStrokeWidth}
          fill="#000"
          strokeWidth={vStrokeWidth}
          stroke="#ffbbee"
          rx={vSize / 4}
          opacity={vBackgroundOpacity}
        />
      )}
      {!!vText && (
        <text
          x={0}
          y={vSize * 0.1}
          fill="#ffddff"
          fontSize={vSize * 0.9}
          textAnchor="middle"
          alignmentBaseline="middle"
          fontFamily={fontFamily}
        >
          {vText}
        </text>
      )}
      {vSuffix && (
        <text
          x={vWidth * 0.22}
          y={vSize * 0.1}
          fill="#ffddff"
          fontSize={vSize * 0.9}
          textAnchor="start"
          alignmentBaseline="middle"
          fontFamily={fontFamily}
        >
          {vSuffix}
        </text>
      )}
    </g>
  );
};
