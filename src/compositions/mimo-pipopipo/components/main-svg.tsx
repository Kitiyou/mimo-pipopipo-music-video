import { HEIGHT, WIDTH } from "../constant";
import {
  baseTf,
  fadeInNoteOpacity,
  flashNote,
  flyNote,
  harmony1Notes,
  harmony1Opacity,
  harmony1Tf,
  harmony1HitOpacity,
  line1Opacity,
  line2Opacity,
  mainHit1Opacity,
  mainHit2Opacity,
  outNoteOpacity,
  pitchTf,
  section1Notes,
  section2Notes1,
  section2Notes2,
  section2Notes3,
  section2NoteScale,
  section2NoteTf,
  section2scale,
  section2Tf1,
  section2Tf2,
  section3EndOpacity,
  section3EndScale,
  section3FillColor,
  section3Filter,
  section3Notes1,
  section3Notes2,
  section3Notes3,
  section3NoteTf1,
  section3StrokeColor,
  section4NotesAll,
  harmony2Notes,
  harmony2Tf,
  harmony2HitOpacity,
  harmony2Opacity,
} from "../data";
import { b, joinTf, refKey } from "../utils";
import { HitLine } from "./hit-line";
import { Note } from "./note";
import { useBeat } from "../hooks/use-beat";

export const MainSvg = () => {
  const beat = useBeat();

  return (
    <svg viewBox={`${-WIDTH / 2} ${-HEIGHT / 2} ${WIDTH} ${HEIGHT}`}>
      {/* hit line layer */}
      <g>
        {beat > b(2, 0, -2) && (
          <HitLine
            key={2}
            width={312}
            height={2000}
            hitOpacity={mainHit2Opacity}
            opacity={line2Opacity}
            fillColor={section3FillColor}
            strokeColor={section3StrokeColor}
            filter={section3Filter()}
            transform={joinTf(baseTf)}
          />
        )}
        {beat < b(2, 0, 1) && (
          <HitLine
            key={1}
            width={312}
            height={2000}
            hitOpacity={mainHit1Opacity}
            opacity={line1Opacity}
            transform={joinTf(section2Tf1, baseTf, section2Tf2, section2scale)}
          />
        )}
        {beat > b(0, 2, 1) && beat < b(0, 4, 1) && (
          <HitLine
            key="harmony-1"
            width={240}
            height={380}
            hitOpacity={harmony1HitOpacity}
            opacity={harmony1Opacity}
            transform={joinTf(harmony1Tf)}
          />
        )}
        {beat > b(0, 6, 1) && beat < b(0, 8, 1) && (
          <HitLine
            key="harmony-2"
            width={240}
            height={380}
            hitOpacity={harmony2HitOpacity}
            opacity={harmony2Opacity}
            transform={joinTf(harmony2Tf)}
          />
        )}
      </g>
      {/* fly note layer */}
      <g>
        {section4NotesAll
          .filter((note) => note.beat <= beat + 4 && note.beat >= beat - 1)
          .reverse()
          .map((note) =>
            [-2, -1, 0, 1, 2].map(
              (i) =>
                !(note.only && i !== note.loc) && (
                  <Note
                    key={`${refKey(note)}-${i}`}
                    size={312}
                    text="P"
                    opacity={
                      note.loc === "all" || note.loc === i
                        ? (beat) => Number(beat <= note.beat)
                        : 0.25
                    }
                    filter={section3Filter(note.beat)}
                    backgroundOpacity={0}
                    transform={joinTf(
                      baseTf,
                      `translate(0 ${i * -280})`,
                      flyNote(note.beat),
                    )}
                  />
                ),
            ),
          )}
        {section3Notes3
          .filter((note) => note.beat <= beat + 3 && note.beat >= beat - 1)
          .reverse()
          .map((note) => (
            <Note
              key={refKey(note)}
              size={312 * 2}
              text={note.text}
              backgroundOpacity={0}
              opacity={section3EndOpacity(note.beat)}
              transform={section3EndScale(note.beat)}
            />
          ))}
        {section3Notes2
          .filter((note) => note.beat >= beat && note.beat <= beat + 4)
          .reverse()
          .map((note) =>
            [-2, 2, -1, 1, 0].map((i) => (
              <Note
                key={`${refKey(note)}-${i}`}
                size={312}
                text={note.text}
                filter={section3Filter(note.beat)}
                transform={joinTf(
                  baseTf,
                  `translate(0 ${i * 120}) rotate(${i * 9})`,
                  flyNote(note.beat),
                )}
              />
            )),
          )}
        {section3Notes1
          .filter((note) => note.beat >= beat && note.beat <= beat + 4)
          .reverse()
          .map((note) => (
            <Note
              key={refKey(note)}
              size={312}
              text={note.text}
              filter={section3Filter(note.beat)}
              transform={joinTf(
                baseTf,
                pitchTf(note.pitch),
                flyNote(note.beat),
                section3NoteTf1,
              )}
            />
          ))}
        {section2Notes3
          .filter((note) => note.beat >= beat && note.beat <= beat + 2)
          .reverse()
          .map((note) => (
            <Note
              key={refKey(note)}
              size={312}
              text={note.text}
              opacity={fadeInNoteOpacity(note.beat, -3)}
              transform={joinTf(
                section2Tf1,
                baseTf,
                section2Tf2(note.beat),
                section2scale(note.beat),
                section2NoteScale(note.beat, -3),
              )}
            />
          ))}
        {section2Notes2
          .filter((note) => note.beat >= beat && note.beat <= beat + 4)
          .reverse()
          .map((note) => (
            <Note
              key={refKey(note)}
              size={312}
              text={note.text}
              transform={joinTf(
                section2Tf1,
                baseTf,
                pitchTf(note.pitch),
                section2Tf2(note.beat),
                flyNote(note.beat),
                section2scale,
              )}
            />
          ))}
        {section2Notes1
          .filter((note) => note.beat >= beat && note.beat <= beat + 4)
          .reverse()
          .map((note) => (
            <Note
              key={refKey(note)}
              size={312}
              text={note.text}
              transform={joinTf(
                section2Tf1,
                baseTf,
                pitchTf(note.pitch),
                flyNote(note.beat),
                section2NoteTf,
              )}
            />
          ))}
        {section1Notes
          .filter((note) => note.beat <= beat + 4 && note.beat >= beat - 0.4)
          .reverse()
          .map((note) => (
            <Note
              key={refKey(note)}
              size={312}
              text={note.roma}
              opacity={outNoteOpacity(note.beat, 0.4)}
              backgroundOpacity={0}
              transform={joinTf(
                baseTf,
                "translate(0 180)",
                flyNote(note.beat, 0.8),
              )}
            />
          ))}
        {section1Notes
          .filter((note) => note.beat >= beat && note.beat <= beat + 4)
          .reverse()
          .map((note) => (
            <Note
              key={refKey(note)}
              size={312}
              text={note.text}
              suffix={note.suffix}
              transform={joinTf(
                baseTf,
                "translate(0 -120)",
                flyNote(note.beat, 0.8),
              )}
            />
          ))}
        {harmony1Notes
          .filter((note) => note.beat >= beat && note.beat <= beat + 4)
          .reverse()
          .map((note) => (
            <Note
              key={refKey(note)}
              size={240}
              text={note.text}
              transform={joinTf(harmony1Tf, flyNote(note.beat, 0.55))}
            />
          ))}
        {harmony2Notes
          .filter((note) => note.beat >= beat && note.beat <= beat + 4)
          .reverse()
          .map((note) => (
            <Note
              key={refKey(note)}
              size={240}
              text={note.text}
              transform={joinTf(harmony2Tf, flyNote(note.beat, 0.55))}
            />
          ))}
      </g>
      {/* flash note layer */}
      <g>
        {section4NotesAll
          .filter((note) => note.beat < beat && note.beat >= beat - 1.2)
          .reverse()
          .map((note) =>
            (note.loc === "all"
              ? [-2, -1, 0, 1, 2]
              : note.loc == null
                ? []
                : [note.loc]
            ).map(
              (i) =>
                !(note.only && i !== note.loc) && (
                  <Note
                    key={`${refKey(note)}-${i}`}
                    size={312}
                    text="P"
                    opacity={outNoteOpacity(note.beat, 1.2)}
                    filter={section3Filter(note.beat)}
                    backgroundOpacity={0}
                    transform={joinTf(
                      baseTf,
                      `translate(0 ${i * -280})`,
                      flashNote(note.beat),
                    )}
                  />
                ),
            ),
          )}
        {section3Notes2
          .filter((note) => note.beat < beat && note.beat >= beat - 1.2)
          .reverse()
          .map((note) =>
            [-2, 2, -1, 1, 0].map((i) => (
              <Note
                key={`${refKey(note)}-${i}`}
                size={312}
                text={note.text}
                opacity={outNoteOpacity(note.beat, 1.2)}
                filter={section3Filter(note.beat)(note.beat)}
                transform={joinTf(
                  baseTf,
                  `translate(0 ${i * 120}) rotate(${i * 9})`,
                  flashNote(note.beat),
                )}
              />
            )),
          )}
        {section3Notes1
          .filter((note) => note.beat < beat && note.beat >= beat - 1.2)
          .reverse()
          .map((note) => (
            <Note
              key={refKey(note)}
              size={312}
              text={note.text}
              opacity={outNoteOpacity(note.beat, 1.2)}
              filter={section3Filter(note.beat)(note.beat)}
              transform={joinTf(
                baseTf,
                pitchTf(note.pitch),
                flashNote(note.beat),
                section3NoteTf1(note.beat),
              )}
            />
          ))}
        {section2Notes2
          .filter((note) => note.beat < beat && note.beat >= beat - 1.2)
          .reverse()
          .map((note) => (
            <Note
              key={refKey(note)}
              size={312}
              text={note.text}
              opacity={outNoteOpacity(note.beat, 1.2)}
              transform={joinTf(
                section2Tf1(note.beat),
                baseTf,
                pitchTf(note.pitch),
                section2Tf2(note.beat),
                flashNote(note.beat),
                section2scale(note.beat),
              )}
            />
          ))}
        {section2Notes1
          .filter((note) => note.beat < beat && note.beat >= beat - 1.2)
          .reverse()
          .map((note) => (
            <Note
              key={refKey(note)}
              size={312}
              text={note.text}
              opacity={outNoteOpacity(note.beat, 1.2)}
              transform={joinTf(
                section2Tf1(note.beat),
                baseTf,
                pitchTf(note.pitch),
                flashNote(note.beat),
              )}
            />
          ))}
        {section1Notes
          .filter((note) => note.beat < beat && note.beat >= beat - 1.2)
          .reverse()
          .map((note) => (
            <Note
              key={refKey(note)}
              size={312}
              text={note.text}
              suffix={note.suffix}
              opacity={outNoteOpacity(note.beat, 1.2)}
              transform={joinTf(
                baseTf,
                "translate(0 -120)",
                flashNote(note.beat),
              )}
            />
          ))}
        {harmony1Notes
          .filter((note) => note.beat < beat && note.beat >= beat - 1.2)
          .reverse()
          .map((note) => (
            <Note
              key={refKey(note)}
              size={240}
              text={note.text}
              opacity={outNoteOpacity(note.beat, 1.2)}
              transform={joinTf(harmony1Tf, flashNote(note.beat))}
            />
          ))}
        {harmony2Notes
          .filter((note) => note.beat < beat && note.beat >= beat - 1.2)
          .reverse()
          .map((note) => (
            <Note
              key={refKey(note)}
              size={240}
              text={note.text}
              opacity={outNoteOpacity(note.beat, 1.2)}
              transform={joinTf(harmony2Tf, flashNote(note.beat))}
            />
          ))}
      </g>
    </svg>
  );
};
