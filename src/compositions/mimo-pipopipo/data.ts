import { Easing, interpolate } from "remotion";
import { b, binaryFindLastIndex, keyFrames, p, to } from "./utils";

export const section1Notes = [
  { beat: b(0, 0, 1), text: "ど", roma: "D" },
  { beat: b(0, 0, 2), text: "こ", roma: "K" },
  { beat: b(0, 0, 3), text: "か", roma: "K" },
  { beat: b(0, 1, 0), text: "に", roma: "N" },
  { beat: b(0, 1, 3), text: "い", roma: "I" },
  { beat: b(0, 2, 0), text: "る", roma: "R" },
  { beat: b(0, 2, 1.5), text: "の", roma: "N" },
  { beat: b(0, 2, 3), text: "か", roma: "K" },
  { beat: b(0, 3, 0), text: "な", roma: "N" },

  { beat: b(0, 4, 1), text: "ど", roma: "D" },
  { beat: b(0, 4, 2), text: "こ", roma: "K" },
  { beat: b(0, 4, 3), text: "か", roma: "K" },
  { beat: b(0, 5, 0), text: "で", roma: "D" },
  { beat: b(0, 5, 3), text: "あ", roma: "A" },
  { beat: b(0, 6, 0), text: "え", roma: "E" },
  { beat: b(0, 6, 1.5), text: "る", roma: "R" },
  { beat: b(0, 6, 3), text: "か", roma: "K" },
  { beat: b(0, 7, 0), text: "な", roma: "N" },

  { beat: b(0, 8, 0), text: "こ", roma: "K" },
  { beat: b(0, 8, 1), text: "の", roma: "N" },
  { beat: b(0, 8, 2), text: "せ", roma: "S" },
  { beat: b(0, 8, 3), text: "か", roma: "K" },
  { beat: b(0, 9, 0), text: "い", roma: "I" },

  { beat: b(0, 9, 3), text: "こ", roma: "K" },
  { beat: b(0, 10, 0), text: "の", roma: "N" },
  { beat: b(0, 10, 1), text: "う", roma: "U" },
  { beat: b(0, 10, 2), text: "ち", roma: "C", suffix: "ゅ" },
  { beat: b(0, 10, 3), text: "う", roma: "U" },
  { beat: b(0, 11, 0), text: "で", roma: "D" },

  { beat: b(0, 11, 3), text: "め", roma: "M" },
  { beat: b(0, 12, 0), text: "ぐ", roma: "G" },
  { beat: b(0, 12, 1), text: "り", roma: "R" },
  { beat: b(0, 12, 2), text: "あ", roma: "A" },
  { beat: b(0, 12, 3), text: "え", roma: "E" },
  { beat: b(0, 13, 0), text: "る", roma: "R" },

  { beat: b(0, 13, 3), text: "そ", roma: "S", suffix: "う" },
  { beat: b(0, 14, 0), text: "し", roma: "S" },
  { beat: b(0, 14, 1.5), text: "ん", roma: "N" },
  { beat: b(0, 14, 3), text: "じ", roma: "J" },
  { beat: b(0, 15, 0), text: "て", roma: "T" },
];

export const harmony1Notes = [
  { beat: b(0, 3, 0), text: "る" },
  { beat: b(0, 3, 1.5), text: "の" },
  { beat: b(0, 3, 3), text: "か" },
  { beat: b(0, 4, 0), text: "な" },
];

export const harmony2Notes = [
  { beat: b(0, 7, 0), text: "え" },
  { beat: b(0, 7, 1.5), text: "る" },
  { beat: b(0, 7, 3), text: "か" },
  { beat: b(0, 8, 0), text: "な" },
];

export const section2Notes1 = [
  { beat: b(1, 0, 0), text: "ピ", pitch: p("5") },
  { beat: b(1, 0, 0.5), text: "ポ", pitch: p("5") },
  { beat: b(1, 0, 1), text: "ピ", pitch: p("5") },
  { beat: b(1, 0, 1.5), text: "ポ", pitch: p("5") },
  { beat: b(1, 0, 2), text: "パ", pitch: p("5") },
  { beat: b(1, 0, 2.5), text: "ピ", pitch: p("3") },
  { beat: b(1, 0, 3), text: "ポ", pitch: p("4") },
  { beat: b(1, 0, 3.5), text: "ペ", pitch: p("#4") },

  { beat: b(1, 1, 0), text: "ピ", pitch: p("5") },
  { beat: b(1, 1, 0.5), text: "ポ", pitch: p("5") },
  { beat: b(1, 1, 1), text: "ピ", pitch: p("5") },
  { beat: b(1, 1, 1.5), text: "ポ", pitch: p("5") },
  { beat: b(1, 1, 2), text: "パ", pitch: p("5") },
  { beat: b(1, 1, 2.5), text: "ピ", pitch: p("3") },
  { beat: b(1, 1, 3), text: "ポ", pitch: p("3") },

  { beat: b(1, 2, 0), text: "ピ", pitch: p("5") },
  { beat: b(1, 2, 0.5), text: "ポ", pitch: p("5") },
  { beat: b(1, 2, 1), text: "ピ", pitch: p("5") },
  { beat: b(1, 2, 1.5), text: "ポ", pitch: p("5") },
  { beat: b(1, 2, 2), text: "パ", pitch: p("5") },
  { beat: b(1, 2, 2.5), text: "ピ", pitch: p("3") },
  { beat: b(1, 2, 3), text: "ポ", pitch: p("4") },
  { beat: b(1, 2, 3.5), text: "ペ", pitch: p("#4") },

  { beat: b(1, 3, 0), text: "ポ", pitch: p("5") },

  { beat: b(1, 4, 0), text: "ピ", pitch: p("5") },
  { beat: b(1, 4, 0.5), text: "ポ", pitch: p("5") },
  { beat: b(1, 4, 1), text: "ピ", pitch: p("5") },
  { beat: b(1, 4, 1.5), text: "ポ", pitch: p("5") },
  { beat: b(1, 4, 2), text: "パ", pitch: p("5") },
  { beat: b(1, 4, 2.5), text: "ピ", pitch: p("3") },
  { beat: b(1, 4, 3), text: "ポ", pitch: p("4") },
  { beat: b(1, 4, 3.5), text: "ペ", pitch: p("#4") },

  { beat: b(1, 5, 0), text: "ピ", pitch: p("5") },
  { beat: b(1, 5, 0.5), text: "ポ", pitch: p("5") },
  { beat: b(1, 5, 1), text: "ピ", pitch: p("5") },
  { beat: b(1, 5, 1.5), text: "ポ", pitch: p("5") },
  { beat: b(1, 5, 2), text: "パ", pitch: p("5") },
  { beat: b(1, 5, 2.5), text: "ピ", pitch: p("3") },
  { beat: b(1, 5, 3), text: "ポ", pitch: p("3") },
];

export const section2Notes2 = [
  { beat: b(1, 6, 0), text: "ピ", pitch: p("5") },
  { beat: b(1, 6, 1), text: "ポ", pitch: p("3") },
  { beat: b(1, 6, 1.5), text: "ピ", pitch: p("5") },
  { beat: b(1, 6, 2.5), text: "ポ", pitch: p("3") },
  { beat: b(1, 6, 3), text: "ピ", pitch: p("5") },
  { beat: b(1, 7, 0), text: "ポ", pitch: p("3") },
  { beat: b(1, 7, 0.5), text: "ピ", pitch: p("5") },
  { beat: b(1, 7, 1.5), text: "ポ", pitch: p("3") },
];

export const section2Notes3 = [
  { beat: b(1, 7, 2), text: "パ" },
  { beat: b(1, 7, 3), text: "ポ" },
];

export const section3Notes1 = [
  { beat: b(2, 0, 0), text: "パ", pitch: p("5") },
  { beat: b(2, 0, 0.5), text: "ペ", pitch: p("#4") },
  { beat: b(2, 0, 1), text: "プ", pitch: p("4") },
  { beat: b(2, 0, 1.5), text: "ピ", pitch: p("3") },
  { beat: b(2, 0, 2), text: "ポ", pitch: p("#2") },

  { beat: b(2, 0, 3), text: "パ", pitch: p("5") },

  { beat: b(2, 0, 3.5), text: "パ", pitch: p("5") },
  { beat: b(2, 1, 0.5), text: "ペ", pitch: p("#4") },
  { beat: b(2, 1, 1), text: "プ", pitch: p("4") },
  { beat: b(2, 1, 1.5), text: "ピ", pitch: p("3") },
  { beat: b(2, 1, 2), text: "ポ", pitch: p("#2") },

  { beat: b(2, 2, 0), text: "パ", pitch: p("5") },
  { beat: b(2, 2, 0.5), text: "ペ", pitch: p("#4") },
  { beat: b(2, 2, 1), text: "プ", pitch: p("4") },
  { beat: b(2, 2, 1.5), text: "ピ", pitch: p("3") },
  { beat: b(2, 2, 2), text: "ポ", pitch: p("#2") },

  { beat: b(2, 2, 3), text: "パ", pitch: p("5") },
  { beat: b(2, 2, 3.5), text: "パ", pitch: p("5") },

  { beat: b(2, 4, 0), text: "パ", pitch: p("5") },
  { beat: b(2, 4, 0.5), text: "ペ", pitch: p("#4") },
  { beat: b(2, 4, 1), text: "プ", pitch: p("4") },
  { beat: b(2, 4, 1.5), text: "ピ", pitch: p("3") },
  { beat: b(2, 4, 2), text: "ポ", pitch: p("#2") },

  { beat: b(2, 4, 3), text: "パ", pitch: p("5") },

  { beat: b(2, 4, 3.5), text: "パ", pitch: p("5") },
  { beat: b(2, 5, 0.5), text: "ペ", pitch: p("#4") },
  { beat: b(2, 5, 1), text: "プ", pitch: p("4") },
  { beat: b(2, 5, 1.5), text: "ピ", pitch: p("3") },
  { beat: b(2, 5, 2), text: "ポ", pitch: p("#2") },
];

export const section3Notes2 = [
  { beat: b(2, 6, 0), text: "ピ" },
  { beat: b(2, 6, 1.5), text: "ポ" },
  { beat: b(2, 6, 3), text: "パ" },
  { beat: b(2, 7, 0.5), text: "ピ", pitch: p("1") },
  { beat: b(2, 7, 1), text: "ポ", pitch: p("1") },
];

export const section3Notes3 = [{ beat: b(2, 7, 2), text: "です!" }];

const section4Notes: { beat: number; loc: number | "all" }[] = [
  { beat: b(3, 0, 0), loc: 0 },
  { beat: b(3, 0, 0.5), loc: 0 },
  { beat: b(3, 0, 1.5), loc: -1 },
  { beat: b(3, 0, 2.5), loc: 1 },
  { beat: b(3, 0, 3), loc: -2 },
  { beat: b(3, 0, 3.5), loc: -1 },

  { beat: b(3, 1, 0), loc: 0 },
  { beat: b(3, 1, 1), loc: 0 },
  { beat: b(3, 1, 1.5), loc: -1 },
  { beat: b(3, 1, 2.5), loc: 1 },
  { beat: b(3, 1, 3), loc: 0 },
  { beat: b(3, 1, 3.5), loc: -1 },

  { beat: b(3, 2, 0), loc: 0 },
  { beat: b(3, 2, 0.5), loc: 0 },
  { beat: b(3, 2, 1), loc: -1 },
  { beat: b(3, 2, 1.5), loc: 1 },
  { beat: b(3, 2, 2.5), loc: 1 },
  { beat: b(3, 2, 3), loc: 0 },
  { beat: b(3, 2, 3.5), loc: 0 },

  { beat: b(3, 3, 0), loc: -1 },
  { beat: b(3, 3, 0.5), loc: 1 },
  { beat: b(3, 3, 1.5), loc: 0 },
  { beat: b(3, 3, 2.5), loc: 0 },
  { beat: b(3, 3, 2.75), loc: 0 },
  { beat: b(3, 3, 3), loc: 0 },
  { beat: b(3, 3, 3.5), loc: -1 },

  { beat: b(3, 4, 0), loc: 0 },
  { beat: b(3, 4, 0.5), loc: 0 },
  { beat: b(3, 4, 1.5), loc: 1 },
  { beat: b(3, 4, 2.5), loc: -1 },
  { beat: b(3, 4, 3), loc: 0 },
  { beat: b(3, 4, 3.5), loc: 0 },

  { beat: b(3, 5, 0), loc: 0 },
  { beat: b(3, 5, 1), loc: 1 },
  { beat: b(3, 5, 1.5), loc: 0 },
  { beat: b(3, 5, 2.5), loc: -1 },
  { beat: b(3, 5, 3), loc: 0 },

  { beat: b(3, 6, 0), loc: 0 },
  { beat: b(3, 6, 0.5), loc: 0 },
  { beat: b(3, 6, 1.5), loc: 0 },
  { beat: b(3, 6, 2), loc: 0 },
  { beat: b(3, 6, 3), loc: 0 },
  { beat: b(3, 6, 3.5), loc: 0 },

  { beat: b(3, 7, 0.5), loc: 1 },
  { beat: b(3, 7, 1.5), loc: 1 },
  { beat: b(3, 7, 2), loc: 0 },
  { beat: b(3, 7, 3), loc: -1 },

  { beat: b(3, 8, 0), loc: "all" },
  { beat: b(3, 8, 0.25), loc: "all" },
  { beat: b(3, 8, 0.5), loc: "all" },
  { beat: b(3, 8, 0.75), loc: "all" },
  { beat: b(3, 8, 1), loc: "all" },
  { beat: b(3, 8, 1.25), loc: "all" },
  { beat: b(3, 8, 1.5), loc: "all" },
];

function calcSection4NotesAll() {
  const noteMap = new Map(section4Notes.map((note) => [note.beat, note]));
  const result: { beat: number; loc: number | "all" | null; only: boolean }[] =
    [];
  for (let beat = b(3, 0, 0); beat < b(3, 8, 0); beat += 0.5) {
    result.push({
      beat,
      loc: noteMap.get(beat)?.loc ?? null,
      only: false,
    });
    noteMap.delete(beat);
  }
  result.push(
    ...Array.from(noteMap.values()).map((note) => ({
      ...note,
      only: note.loc === "all" ? false : true,
    })),
  );
  result.sort((a, b) => a.beat - b.beat);
  return result;
}
export const section4NotesAll = calcSection4NotesAll();

function beatsHitOpacity(beats: number[]) {
  return (beat: number) => {
    const index = binaryFindLastIndex(beats, (b) => b <= beat);
    if (index === -1) return 0;

    const beatDiff = beat - beats[index];

    return interpolate(beatDiff, [0, 1.5], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.ease),
    });
  };
}

export const mainHit1Opacity = beatsHitOpacity(
  [
    ...section1Notes,
    ...section2Notes1,
    ...section2Notes2,
    ...section2Notes3,
  ].map((n) => n.beat),
);

export const mainHit2Opacity = beatsHitOpacity(
  [...section3Notes1, ...section3Notes2, ...section4Notes].map((n) => n.beat),
);

export const harmony1HitOpacity = beatsHitOpacity(
  [...harmony1Notes].map((n) => n.beat),
);

export const harmony2HitOpacity = beatsHitOpacity(
  [...harmony2Notes].map((n) => n.beat),
);

export const line1Opacity = (beat: number) =>
  interpolate(beat, [b(2, 0, -1), b(2, 0, 0)], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

export const line2Opacity = (beat: number) =>
  interpolate(beat, [b(2, 0, -2), b(2, 0, -1)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

export const baseTf = "translate(-560)";

export const flyNote =
  (noteBeat: number, speed = 1) =>
  (beat: number) =>
    `translate(${512 * speed * (noteBeat - beat)})`;

export const fadeInNoteOpacity =
  (noteBeat: number, from: number) => (beat: number) =>
    interpolate(beat - noteBeat, [from, 0], [0, 1]);

export const flashNote = (noteBeat: number) => (beat: number) =>
  `scale(${interpolate(beat - noteBeat, [0, 1.2], [1, 1.4], {
    easing: Easing.out(Easing.ease),
  })})`;

export const outNoteOpacity =
  (noteBeat: number, outBeat: number) => (beat: number) =>
    interpolate(beat - noteBeat, [0, outBeat], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.ease),
    });

export const pitchTf = (pitch: number) => `translate(0 ${-pitch * 120 - 220})`;

const eios = Easing.inOut(Easing.sin);

export const section2Tf1 = keyFrames([
  { beat: b(1, 0, -1), value: "" },
  {
    beat: b(1, 0, 0),
    value: (p: number) => `rotate(${to(0, -6)(p)})`,
    easing: eios,
  },
  {
    beat: b(1, 0, 2),
    value: (p: number) => `rotate(${to(-6, 6)(p)})`,
    easing: eios,
  },
  ...new Array(5).fill(0).flatMap((_, i) => [
    {
      beat: b(1, i + 1, 0),
      value: (p: number) => `rotate(${to(6, -6)(p)})`,
      easing: eios,
    },
    {
      beat: b(1, i + 1, 2),
      value: (p: number) => `rotate(${to(-6, 6)(p)})`,
      easing: eios,
    },
  ]),
  {
    beat: b(1, 5, 3),
    value: (p: number) => `rotate(${to(6, 0)(p)})`,
    easing: eios,
  },
]);

export const section2Tf2 = keyFrames([
  { beat: b(1, 6, -0.5), value: "" },
  ...new Array(4).fill(0).flatMap((_, i) => [
    {
      beat: b(1, 6, i * 1.5 + 0),
      value: (p: number) => `translate(${to(i * 80 + 0, i * 80 + 160)(p)})`,
      easing: Easing.quad,
    },
    {
      beat: b(1, 6, i * 1.5 + 1),
      value: (p: number) => `translate(${to(i * 80 + 160, i * 80 + 80)(p)})`,
      easing: Easing.out(Easing.quad),
    },
  ]),
  { beat: b(1, 7, 2), value: (p) => `translate(${to(320, 560)(p)})` },
]);

export const section2scale = keyFrames([
  { beat: b(1, 6, -0.5), value: "" },
  ...new Array(4).fill(0).flatMap((_, i) => [
    {
      beat: b(1, 6, i * 1.5 + 0),
      value: (p: number) => `scale(${to(i * 0.1 + 1, i * 0.1 + 1.2)(p)})`,
      easing: Easing.quad,
    },
    {
      beat: b(1, 6, i * 1.5 + 1),
      value: (p: number) => `scale(${to(i * 0.1 + 1.2, i * 0.1 + 1.1)(p)})`,
      easing: Easing.out(Easing.quad),
    },
  ]),
  { beat: b(1, 7, 2), value: (p) => `scale(${to(1.4, 1.75)(p)})` },
]);

export const section2NoteTf = keyFrames([
  ...new Array(7).fill(0).flatMap((_, i) => [
    {
      beat: b(1, i - 1, 0),
      value: (p: number) => `rotate(${to(15, -15)(p)})`,
      easing: eios,
    },
    {
      beat: b(1, i - 1, 2),
      value: (p: number) => `rotate(${to(-15, 15)(p)})`,
      easing: eios,
    },
  ]),
]);
export const section2NoteScale =
  (noteBeat: number, from: number) => (beat: number) =>
    `scale(${interpolate(beat - noteBeat, [from, 0], [0, 1])})`;

export const section3NoteTf1 = keyFrames([
  ...new Array(16).fill(0).flatMap((_, i) => [
    {
      beat: b(2, -1, i * 2),
      value: (p: number) => `rotate(${to(18, -18)(p)})`,
      easing: eios,
    },
    {
      beat: b(2, -1, i * 2 + 1),
      value: (p: number) => `rotate(${to(-18, 18)(p)})`,
      easing: eios,
    },
  ]),
]);

export const section3Filter = (noteBeat?: number) => (beat: number) =>
  beat < b(3, 0, -2)
    ? `hue-rotate(${((beat / 3 + (noteBeat ?? beat) / 6 + 0.5) % 1) * 360}deg)`
    : "";

export const section3EndOpacity = (noteBeat: number) => (beat: number) =>
  interpolate(beat - noteBeat, [-3, 0, 1], [0, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

export const section3EndScale = (noteBeat: number) => (beat: number) =>
  `scale(${interpolate(beat - noteBeat, [-3, 1], [0.4, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  })})`;

export const section3FillColor = (beat: number) =>
  beat < b(3, 0, -2) ? "#ff99cc" : "#ffe6f3";

export const section3StrokeColor = (beat: number) =>
  beat < b(3, 0, -2) ? "#ffcce6ff" : "#ffffff";

export const harmony1Tf = "translate(-60 -320) rotate(0)";

export const harmony1Opacity = (beat: number) =>
  interpolate(
    beat,
    [b(0, 2, 1), b(0, 2, 2), b(0, 4, 0), b(0, 4, 1)],
    [0, 1, 1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

export const harmony2Tf = "translate(-60 320) rotate(0)";

export const harmony2Opacity = (beat: number) => harmony1Opacity(beat - 16);

export const allBeats = [
  ...section1Notes,
  ...section2Notes1,
  ...section2Notes2,
  ...section2Notes3,
  ...section3Notes1,
  ...section3Notes2,
  ...section4Notes,
  ...harmony1Notes,
  ...harmony2Notes,
]
  .map((n) => n.beat)
  .sort((a, b) => a - b);
