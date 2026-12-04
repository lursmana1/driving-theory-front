import { ART, LightHead, Tree } from "./art";
import { timing } from "./crossroad";
import { HEIGHT, segmentLength, type MotionKey, type Segment } from "./motion";
import type { LiveActor, LiveScene, LiveStep } from "./types";
import { BLUE_CAR, WHITE_CAR } from "./vehicles";

/**
 * U-turn through the gap in a wide grass strip, where a red light stands (tickets 168 and 169). The road on the right is
 * crossed first; our three lanes are right of the strip.
 */
const SCALE = 0.7;
const LANE = 58;
const LENGTH = BLUE_CAR.size[0] * SCALE;
/** Edges of the two carriageways and the strip between them. */
const [LEFT, STRIP, OURS] = [250, 424, 560];
const RIGHT = OURS + 3 * LANE;
/** The gap, and our stop line. */
const [TOP, BOTTOM, STOP] = [142, 300, 314];
/** Our lane, the way through the gap and the lane on the other side. */
const [FROM, Y, TO] = [OURS + LANE / 2, 218, STRIP - LANE / 2];
const R = 46;
const ROLL = 38;
const GO = 1.8;
const SPEED = 100;
/** The stop line in the gap: where the crossing of the other carriageway begins. */
const GAP_LINE = STRIP + 10;

const START = STOP + 8 + LENGTH / 2 + ROLL;
const PATH: readonly Segment[] = [
  { type: "line", from: [FROM, START], to: [FROM, Y + R] },
  { type: "arc", center: [FROM - R, Y + R], r: R, from: 0, to: -90 },
  { type: "line", from: [FROM - R, Y], to: [TO + R, Y] },
  { type: "arc", center: [TO + R, Y + R], r: R, from: -90, to: -180 },
  { type: "line", from: [TO, Y + R], to: [TO, HEIGHT + LENGTH / 2 + 10] },
];
const TOTAL = PATH.reduce((sum, s) => sum + segmentLength(s), 0);
const TURNED = TOTAL - segmentLength(PATH[4]);
const AT_LINE = segmentLength(PATH[0]) + segmentLength(PATH[1]) + FROM - R - (GAP_LINE + 10 + LENGTH / 2);

/** Drives in on green, stops at the line in the gap and goes on at second `until`. */
function stopping(until: number): MotionKey[] {
  const keys: MotionKey[] = [
    { t: 0, d: 0, v: 50 },
    { t: 1.5, d: ROLL, v: 0 },
    { t: GO, d: ROLL, v: 0 },
  ];
  const moveTo = (d: number, v: number) => {
    const last = keys[keys.length - 1];
    keys.push({ t: last.t + (2 * (d - last.d)) / (last.v + v), d, v });
  };
  moveTo(ROLL + 65, SPEED);
  moveTo(AT_LINE - 55, SPEED);
  moveTo(AT_LINE, 0);
  keys.push({ t: until, d: AT_LINE, v: 0 });
  moveTo(AT_LINE + 65, SPEED);
  moveTo(TURNED, SPEED);
  moveTo(TOTAL, 220);
  return keys;
}

/** Painted arrows of our lanes, driving up. */
const ARROWS = [
  "M0 24V-24M-8 -14L0 -25L8 -14M0 10H-18M-10 2L-19 10L-10 18",
  "M0 24V-24M-8 -14L0 -25L8 -14",
  "M0 24V-24M-8 -14L0 -25L8 -14M0 10H18M10 2L19 10L10 18",
];

function World({ stopLine, greenAt }: { stopLine: boolean; greenAt?: number }) {
  return (
    <>
      <rect width={1006} height={HEIGHT} fill={ART.grass} />
      <path
        d={`M${LEFT} -10H${RIGHT}V${TOP - 34}Q${RIGHT} ${TOP} ${RIGHT + 34} ${TOP}H1016V${BOTTOM}H${RIGHT + 34}Q${RIGHT} ${BOTTOM} ${RIGHT} ${BOTTOM + 34}V552H${LEFT}Z`}
        fill={ART.road}
        stroke={ART.kerb}
        strokeWidth={7}
      />
      <g fill={ART.grass} stroke={ART.kerb} strokeWidth={7}>
        <path d={`M${STRIP} -10V${TOP - 26}Q${STRIP} ${TOP} ${STRIP + 26} ${TOP}H${OURS - 26}Q${OURS} ${TOP} ${OURS} ${TOP - 26}V-10Z`} />
        <path
          d={`M${STRIP} 552V${BOTTOM + 26}Q${STRIP} ${BOTTOM} ${STRIP + 26} ${BOTTOM}H${OURS - 26}Q${OURS} ${BOTTOM} ${OURS} ${BOTTOM + 26}V552Z`}
        />
      </g>
      <g stroke={ART.marking} strokeWidth={5} fill="none">
        {[1, 2].map((i) => (
          <path key={i} d={`M${OURS + i * LANE} ${STOP}V430`} />
        ))}
        {[1, 2].map((i) => (
          <path
            key={i}
            d={`M${OURS + i * LANE} 440V552M${OURS + i * LANE} ${TOP - 10}V-10M${LEFT + i * LANE} -10V${TOP - 20}M${LEFT + i * LANE} ${BOTTOM}V552`}
            strokeDasharray="30 22"
          />
        ))}
        <path d={`M${OURS + 4} ${STOP}H${RIGHT - 4}M${LEFT + 4} ${TOP - 14}H${STRIP - 4}`} strokeWidth={7} />
        <path d={`M${RIGHT + 60} ${TOP + 4}V221H1010`} />
        {ARROWS.map((d, i) => (
          <path key={d} d={d} transform={`translate(${OURS + (i + 0.5) * LANE} 470)`} />
        ))}
        {stopLine && <path d={`M${GAP_LINE} ${TOP + 8}V${BOTTOM - 8}`} stroke={ART.white} strokeWidth={10} />}
      </g>
      <g
        transform={`translate(${RIGHT + 66 + (WHITE_CAR.size[0] / 2) * SCALE} 182) rotate(180) scale(${SCALE})`}
      >
        {WHITE_CAR.art}
      </g>
      {(
        [
          [90, 80, 34],
          [180, 160, 28],
          [80, 300, 34],
          [180, 440, 32],
          [960, 60, 30],
          [860, 50, 26],
          [940, 440, 34],
          [492, 480, 24],
        ] as const
      ).map(([x, y, r]) => (
        <Tree key={`${x} ${y}`} x={x} y={y} r={r} />
      ))}
      <g transform={`translate(${(STRIP + OURS) / 2} 62) scale(1.9)`}>
        <LightHead red />
        {greenAt && (
          <g data-from={greenAt} opacity={0}>
            <LightHead green />
          </g>
        )}
      </g>
      <g transform={`translate(${RIGHT + 70} 396) scale(1.9)`}>
        <LightHead green />
      </g>
      <g transform={`translate(${RIGHT + 60} 96)`}>
        <LightHead red />
      </g>
    </>
  );
}

/** With a stop line in the gap the car waits there until second `greenAt`. */
export function medianUTurn({
  greenAt,
  mark,
  label,
  caption,
}: { greenAt?: number } & Pick<LiveStep, "mark" | "label" | "caption">): LiveScene {
  const car: LiveActor = {
    id: "car",
    art: <g transform={`scale(${SCALE})`}>{BLUE_CAR.art}</g>,
    size: [LENGTH, BLUE_CAR.size[1] * SCALE],
    path: PATH,
    keys: greenAt ? stopping(greenAt + 0.4) : timing(GO, 0, TOTAL, TURNED, SPEED),
    waitsAt: ROLL,
    blinker: "left",
    numberRight: true,
  };
  return {
    duration: car.keys[car.keys.length - 1].t,
    actors: [car],
    renderWorld: () => <World stopLine={!!greenAt} greenAt={greenAt} />,
    steps: [{ actors: ["car"], mark, start: 0, still: greenAt ? greenAt - 0.5 : 4.4, label, caption }],
  };
}
