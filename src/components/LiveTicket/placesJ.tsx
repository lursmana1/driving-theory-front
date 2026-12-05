import { ART } from "./art";
import { Sign } from "./crossroad";
import { along, beside, freeform, type FreeVehicle, type Line } from "./freeform";
import { HEIGHT, RAD, WIDTH } from "./motion";
import type { LiveScene } from "./types";

/**
 * Agent J's places. A one-lane roundabout with four two-way roads (ticket 12): an island with a black-and-white kerb, no lane line on
 * the ring, a give-way line and sign where the southern road enters. Traffic goes counter-clockwise.
 */
const CENTRE = [430, 232] as const;
const ISLAND = 92;
const EDGE = 176;
/** Middle of the ring's one lane. */
export const RING = 134;
const FLARE = 60;
const HALF = 48;

/** Direction away from the ring. */
const ROADS = { w: 180, s: 90, e: 0, n: -90 } as const;
type Road = keyof typeof ROADS;

const axis = (road: Road): Line => ({ at: CENTRE, heading: ROADS[road] });

/** Out of the ring, in the middle of the right half. */
export const ringExit = (road: Road): Line => beside(axis(road), HALF / 2);

/** Into the ring from `away` px from its centre. */
export const ringEntry = (road: Road, away: number): Line => ({
  at: along(axis(road), away, -HALF / 2),
  heading: ROADS[road] + 180,
});

/** The lane at `angle` degrees (0 = east, 90 = south), as the line that touches it there. */
export const ringAt = (angle: number, r: number = RING): Line => ({
  at: [CENTRE[0] + r * Math.cos(angle * RAD), CENTRE[1] + r * Math.sin(angle * RAD)],
  heading: angle - 90,
});

function roadShape() {
  const a = Math.sqrt((EDGE + FLARE) ** 2 - (HALF + FLARE) ** 2);
  const k = EDGE / (EDGE + FLARE);
  const [qx, qy] = [a * k, (HALF + FLARE) * k];
  const arc = `A${FLARE} ${FLARE} 0 0 1`;
  return `M900 ${-HALF}H${a}${arc} ${qx} ${-qy}L0 0L${qx} ${qy}${arc} ${a} ${HALF}H900Z`;
}

function Asphalt(props: { fill?: string; stroke?: string; strokeWidth?: number }) {
  return (
    <g {...props}>
      <circle cx={CENTRE[0]} cy={CENTRE[1]} r={EDGE} />
      {Object.values(ROADS).map((heading) => (
        <path key={heading} d={roadShape()} transform={`translate(${CENTRE.join(" ")}) rotate(${heading})`} />
      ))}
    </g>
  );
}

function RoundaboutSign({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={22} fill="#1f5fc0" stroke={ART.white} strokeWidth={3} />
      {[0, 120, 240].map((turn) => (
        <g key={turn} transform={`rotate(${turn})`}>
          <path d="M11 -3A11 11 0 0 0 0 -11" fill="none" stroke={ART.white} strokeWidth={4} />
          <path d="M2 -17V-5L-6 -11Z" fill={ART.white} />
        </g>
      ))}
    </g>
  );
}

function World() {
  const [cx, cy] = CENTRE;
  const kerb = 2 * Math.PI * (ISLAND - 5);
  return (
    <>
      <rect width={WIDTH} height={HEIGHT} fill={ART.grass} />
      <Asphalt stroke={ART.pavement} strokeWidth={56} />
      <Asphalt stroke={ART.kerb} strokeWidth={7} />
      <Asphalt fill={ART.road} />
      <g fill="none" stroke={ART.marking}>
        {Object.values(ROADS).map((heading) => (
          <path
            key={heading}
            d={`M${EDGE + 40} 0H900`}
            strokeWidth={5}
            strokeDasharray="30 22"
            transform={`translate(${cx} ${cy}) rotate(${heading})`}
          />
        ))}
      </g>
      <circle cx={cx} cy={cy} r={ISLAND} fill={ART.grass} />
      <circle cx={cx} cy={cy} r={ISLAND - 5} fill="none" stroke={ART.white} strokeWidth={10} />
      <circle
        cx={cx}
        cy={cy}
        r={ISLAND - 5}
        fill="none"
        stroke={ART.ink}
        strokeWidth={10}
        strokeDasharray={`${kerb / 32} ${kerb / 32}`}
      />
      <g fill={ART.marking} transform={`translate(${cx} ${cy}) rotate(${ROADS.s})`}>
        {[-40, -24, -8].map((y) => (
          <path key={y} d={`M${EDGE + 16} ${y - 6}v12l11 -6z`} />
        ))}
      </g>
      <Sign type="giveWay" x={cx + HALF + 70} y={cy + EDGE + 30} />
      <RoundaboutSign x={cx + HALF + 70} y={cy + EDGE + 80} />
    </>
  );
}

export function ringJunction(config: { scale: number; vehicles: readonly FreeVehicle[] }): LiveScene {
  return freeform({ scale: config.scale, renderWorld: () => <World />, vehicles: config.vehicles });
}
