import React, { useId } from "react";
import { AnimeValue } from "../types";
import { useBeat } from "../hooks/use-beat";
import { v } from "../utils";

const BORDER_WIDTH = 4;

interface HitLineProps {
  width: AnimeValue<number>;
  height: AnimeValue<number>;
  transform?: AnimeValue<string>;
  hitOpacity?: AnimeValue<number>;
  opacity?: AnimeValue<number>;
  fillColor?: AnimeValue<string>;
  strokeColor?: AnimeValue<string>;
  filter?: AnimeValue<string>;
}
export const HitLine: React.FC<HitLineProps> = ({
  width,
  height,
  transform,
  hitOpacity = 0,
  opacity,
  fillColor = "#ffe6f3",
  strokeColor = "#ffffff",
  filter,
}) => {
  const beat = useBeat();

  const vWidth = v(width, beat);
  const vHeight = v(height, beat);
  const vTransform = v(transform, beat);
  const vHitOpacity = v(hitOpacity, beat);
  const vOpacity = v(opacity, beat);
  const vFillColor = v(fillColor, beat);
  const vShadowColor = v(strokeColor, beat);
  const vFilter = v(filter, beat);

  const id = useId();

  return (
    <g
      transform={vTransform}
      opacity={vOpacity}
      style={vFilter ? { filter: vFilter } : undefined}
    >
      <defs>
        <filter
          id={`shadow-filter-${id}`}
          x="-80%"
          y="-80%"
          width="260%"
          height="260%"
        >
          <feDropShadow
            dx="0"
            dy="0"
            stdDeviation={vWidth / 4}
            floodColor={vShadowColor}
            in="SourceGraphic"
            result="shadowOut"
          />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 1
                    0 0 0 0 1
                    0 0 0 0 1
                    0 0 0 -1 1"
            in="SourceGraphic"
            result="maskOut"
          />
          <feComposite
            in="shadowOut"
            in2="maskOut"
            operator="arithmetic"
            k1="1"
            k2="0"
            k3="0"
            k4="0"
          />
        </filter>
      </defs>
      <rect
        x={-vWidth / 2}
        y={-vHeight / 2}
        width={vWidth}
        height={vHeight}
        fill={vFillColor}
        opacity={0.2 + vHitOpacity * 0.3}
      />
      <rect
        x={-vWidth / 2}
        y={-vHeight / 2}
        width={BORDER_WIDTH}
        height={vHeight}
        fill={vShadowColor}
      />
      <rect
        x={vWidth / 2 - BORDER_WIDTH}
        y={-vHeight / 2}
        width={BORDER_WIDTH}
        height={vHeight}
        fill={vShadowColor}
      />
      <g opacity={vHitOpacity}>
        <rect
          x={-vWidth / 2}
          y={-vHeight / 2}
          width={vWidth}
          height={vHeight}
          fill="#ffffff"
          filter={`url(#shadow-filter-${id})`}
        />
      </g>
    </g>
  );
};
