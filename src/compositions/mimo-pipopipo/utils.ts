import { SECTION_START_BAR } from "./constant";
import { AnimeValue } from "./types";

/**
 * 乐段小节节拍组合转为节拍数
 * @param section 乐段数
 * @param bar 乐段内小节数
 * @param beat 小节内节拍数
 * @returns 节拍数
 */
export function b(section = 0, bar = 0, beat = 0) {
  return (SECTION_START_BAR[section] + bar) * 4 + beat;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function isFunction(value: any): value is (...args: any) => any {
  return typeof value === "function";
}
/**
 * AnimeValue转为值
 * @param value AnimeValue
 * @param beat 当前beat
 * @returns 值
 */
export function v<T>(value: AnimeValue<T>, beat: number): T {
  return isFunction(value) ? value(beat) : value;
}

const refMap = new WeakMap<WeakKey, number>();
let lastRefKey = 0;
export function refKey(obj: WeakKey): number {
  if (!refMap.has(obj)) {
    lastRefKey += 1;
    refMap.set(obj, lastRefKey);
    return lastRefKey;
  }
  return refMap.get(obj)!;
}

/**
 * 连接多个AnimeValue形式的transform
 * @param transforms AnimeValue数组
 * @returns 连接后的AnimeValue
 */
export function joinTf(
  ...transforms: AnimeValue<string>[]
): AnimeValue<string> {
  return (beat: number) =>
    transforms
      .map((tf) => v(tf, beat))
      .filter((tf) => tf)
      .join(" ");
}

/**
 * 二分法寻找数组内最后一个
 * @param array 数组
 * @param predicate 条件
 * @returns 索引，[-1, array.length - 1]
 */
export function binaryFindLastIndex<T>(
  array: T[],
  predicate: (value: T) => boolean,
) {
  let low = 0;
  let high = array.length - 1;
  let result = -1;

  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    if (predicate(array[mid])) {
      result = mid;
      low = mid + 1;
    } else {
      high = mid - 1;
    }
  }

  return result;
}

/**
 * 生成线性函数
 * @param start 0时的函数值
 * @param end 1时的函数值
 * @returns 线性函数
 */
export function to(start: number, end: number) {
  return (p: number) => start + (end - start) * p;
}

export interface KeyFrame<T> {
  beat: number;
  value: T | ((p: number) => T);
  easing?: (p: number) => number;
}
/**
 * 通过关键帧的形式表示AnimeValue
 * @param frames 关键帧数组，至少一个
 * @returns AnimeValue
 */
export function keyFrames<T>(frames: KeyFrame<T>[]): (beat: number) => T {
  if (frames.length === 0) {
    throw new Error("keyFrames: frames is empty");
  }

  return (beat: number) => {
    const index = binaryFindLastIndex(frames, (f) => f.beat <= beat);

    // 所有frame之前，取第一个的value(1)
    if (index === -1) {
      const value = frames[0].value;
      return isFunction(value) ? value(1) : value;
    }
    // 最后一个frame上或最后一个frame之后，取最后一个的value(1)
    if (index === frames.length - 1) {
      const value = frames[index].value;
      return isFunction(value) ? value(1) : value;
    }

    const current = frames[index];
    // 某一个frame上，取该frame的value(1)，有重叠的frame会取到最后一个
    if (current.beat === beat) {
      const value = current.value;
      return isFunction(value) ? value(1) : value;
    }

    const next = frames[index + 1];
    // 两个frame之间，如果next没有插值函数，取current的value(1)
    if (!isFunction(next.value)) {
      const value = current.value;
      return isFunction(value) ? value(1) : value;
    }

    // 两个frame之间，如果next有插值函数，根据next的差值函数插值
    const p = (beat - current.beat) / (next.beat - current.beat);
    return next.value(current.easing ? current.easing(p) : p);
  };
}

const PITCH_MAP = {
  "5": 0,
  "#4": -1,
  "4": -2,
  "3": -3,
  "#2": -4,
  "2": -5,
  "1": -7,
};
/**
 * 唱名转音高
 * @param pitchName 唱名
 * @returns 音高
 */
export function p(pitchName: keyof typeof PITCH_MAP): number {
  return PITCH_MAP[pitchName];
}
