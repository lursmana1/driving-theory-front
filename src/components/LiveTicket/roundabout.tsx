import type { ReactNode } from "react";
import { ART } from "./art";
import { Sign } from "./crossroad";
import { along, beside, freeform, type FreeVehicle, type Line } from "./freeform";
import type { LiveScene } from "./types";
import { HEIGHT, RAD, WIDTH } from "./motion";

/**
 * The roundabout of tickets 13, 88 and 91, copied from their photos: an island with a black-and-white kerb, two lanes with a
 * dashed line between them, and three two-way roads (north-west, east, south-east). Traffic goes counter-clockwise.
 */
const CENTRE = [430, 206] as const;
const ISLAND = 84;
const LANE_LINE = 144;
const EDGE = 190;
/** Middle of the inner and the outer lane. */
export const INNER = 116;
export const OUTER = 167;
const FLARE = 70;

/** Direction away from the ring, and the width of one half of the road. */
const ROADS = {
  nw: { heading: 200, half: 48 },
  e: { heading: -15, half: 48 },
  se: { heading: 65, half: 96 },
} as const;
type Road = keyof typeof ROADS;

const axis = (road: Road): Line => ({ at: CENTRE, heading: ROADS[road].heading });

/** Out of the ring, on the right half; `right` = distance from the centre line. */
export const exitLane = (road: Road, right: number = ROADS[road].half / 2): Line => beside(axis(road), right);

/** Into the ring from `away` px from its centre. */
export const entryLane = (road: Road, away: number): Line => ({
  at: along(axis(road), away, -ROADS[road].half / 2),
  heading: ROADS[road].heading + 180,
});

/** The lane with radius `r` at `angle` degrees (0 = east, 90 = south), as the line that touches it there. */
export const ring = (r: number, angle: number): Line => ({
  at: [CENTRE[0] + r * Math.cos(angle * RAD), CENTRE[1] + r * Math.sin(angle * RAD)],
  heading: angle - 90,
});

/** Along +x from the ring's centre, with corners that curve into the ring. */
function roadShape(half: number) {
  const a = Math.sqrt((EDGE + FLARE) ** 2 - (half + FLARE) ** 2);
  const k = EDGE / (EDGE + FLARE);
  const [qx, qy] = [a * k, (half + FLARE) * k];
  const arc = `A${FLARE} ${FLARE} 0 0 1`;
  return `M900 ${-half}H${a}${arc} ${qx} ${-qy}L0 0L${qx} ${qy}${arc} ${a} ${half}H900Z`;
}

function Asphalt(props: { fill?: string; stroke?: string; strokeWidth?: number }) {
  return (
    <g {...props}>
      <circle cx={CENTRE[0]} cy={CENTRE[1]} r={EDGE} />
      {Object.values(ROADS).map(({ heading, half }) => (
        <path key={heading} d={roadShape(half)} transform={`translate(${CENTRE.join(" ")}) rotate(${heading})`} />
      ))}
    </g>
  );
}

function World({ giveWay, plainRing, objects }: { giveWay?: boolean; plainRing?: boolean; objects?: ReactNode }) {
  const [cx, cy] = CENTRE;
  const kerb = 2 * Math.PI * (ISLAND - 5);
  const signX = cx + 270;
  return (
    <>
      <rect width={WIDTH} height={HEIGHT} fill={ART.grass} />
      <Asphalt stroke={ART.pavement} strokeWidth={56} />
      <Asphalt stroke={ART.kerb} strokeWidth={7} />
      <Asphalt fill={ART.road} />
      <g fill="none" stroke={ART.marking}>
        {!plainRing && <circle cx={cx} cy={cy} r={LANE_LINE} strokeWidth={5} strokeDasharray="30 22" />}
        {Object.values(ROADS).map(({ heading }) => (
          <path
            key={heading}
            d="M252 0H900"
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
      {giveWay && (
        <g fill={ART.marking} transform={`translate(${cx} ${cy}) rotate(${ROADS.se.heading})`}>
          {[-84, -62, -40, -18].map((y) => (
            <path key={y} d={`M212 ${y - 8}v16l14 -8z`} />
          ))}
        </g>
      )}
      {giveWay && <Sign type="giveWay" x={signX} y={cy + 140} />}
      <g transform={`translate(${signX} ${cy + 186})`}>
        <circle r={22} fill="#1f5fc0" stroke={ART.white} strokeWidth={3} />
        {[0, 120, 240].map((turn) => (
          <g key={turn} transform={`rotate(${turn})`}>
            <path d="M11 -3A11 11 0 0 0 0 -11" fill="none" stroke={ART.white} strokeWidth={4} />
            <path d="M2 -17V-5L-6 -11Z" fill={ART.white} />
          </g>
        ))}
      </g>
      {objects}
    </>
  );
}

export function roundabout(config: {
  scale: number;
  /** Give-way line and sign where the south-east road enters. */
  giveWay?: boolean;
  /** No line between the two lanes of the ring. */
  plainRing?: boolean;
  objects?: ReactNode;
  vehicles: readonly FreeVehicle[];
}): LiveScene {
  return freeform({
    scale: config.scale,
    renderWorld: () => <World giveWay={config.giveWay} plainRing={config.plainRing} objects={config.objects} />,
    vehicles: config.vehicles,
  });
}
