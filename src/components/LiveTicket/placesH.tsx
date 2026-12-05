import type { ReactNode } from "react";
import { ART, Tree } from "./art";
import type { Copy } from "./crossroad";
import {
  distanceAt,
  drive,
  HEIGHT,
  pathData,
  pathLength,
  poseAt,
  RAD,
  WIDTH,
  type MotionKey,
  type Move,
  type Point,
  type Segment,
} from "./motion";
import type { Walker } from "./people";
import { Motorway } from "./placesC";
import type { LiveScene, LiveStep, LiveText } from "./types";

/** Motorway entries and exits with the photo's ways A and B, and vehicles that tow another one. */
type At = { x: number; y: number };
type Model = { art: ReactNode; size: Point };

/** A waiting vehicle rolls this far before it stops. */
const ROLL = 38;
/** A way that isn't allowed is shown this many seconds. */
const READING = 4.2;
/** Between two drives. */
const PAUSE = 0.4;

/** An S of two equal arcs: `dy` px to the right (minus: to the left) within `length` px. */
export function sideways(dy: number, length: number): Move[] {
  const angle = (2 * Math.atan(Math.abs(dy) / length)) / RAD;
  const r = length / (2 * Math.sin(angle * RAD));
  const sweep = Math.sign(dy) * angle;
  return [[r, sweep], [r, -sweep]];
}

type Way = {
  id: string;
  /** From the place where the car stands; an allowed way goes on straight out of the picture. */
  moves: readonly Move[];
  /** Red: shown, never driven. */
  forbidden?: true;
  /** Speed from this many px after its place on; `[0, v]` = the speed it reaches first. */
  speeds?: readonly Point[];
  numberRight?: boolean;
  blinker?: "left" | "right";
  label: LiveText;
  caption: LiveText;
};

type WaysConfig = {
  car: Model;
  at: Point;
  heading?: number;
  scale: number;
  /** Behind the car on a rope or bar of `rope` px (unscaled, like the sizes). */
  towed?: Model & { rope: number };
  ways: readonly Way[];
  renderWorld: LiveScene["renderWorld"];
};

/** Until a vehicle with this half length is out of the picture. */
function wayOut({ x, y, heading }: { x: number; y: number; heading: number }, half: number): number {
  const [c, s] = [Math.cos(heading * RAD), Math.sin(heading * RAD)];
  const toX = c > 0.01 ? (WIDTH + half - x) / c : Infinity;
  const toY = s > 0.01 ? (HEIGHT + half - y) / s : s < -0.01 ? (-half - y) / s : Infinity;
  return Math.min(toX, toY);
}

/**
 * The way of a towed vehicle: it always points to the back of the vehicle in front, at a fixed distance, so it cuts the corner
 * a little, as a real one does. `at`: its distance when the front one has driven `d` px.
 */
function pulled(front: readonly Segment[], hitch: number, bar: number): { path: Segment[]; at: (d: number) => number } {
  const STEP = 0.5;
  const back = (d: number): Point => {
    const { x, y, heading } = poseAt(front, d);
    return [x - hitch * Math.cos(heading * RAD), y - hitch * Math.sin(heading * RAD)];
  };
  const start = poseAt(front, 0);
  let [x, y] = [start.x - (hitch + bar) * Math.cos(start.heading * RAD), start.y - (hitch + bar) * Math.sin(start.heading * RAD)];
  let from: Point = [x, y];
  let heading = start.heading;
  const driven = [0];
  const path: Segment[] = [];
  for (let d = STEP; d <= pathLength(front); d += STEP) {
    const [hx, hy] = back(d);
    const distance = Math.hypot(hx - x, hy - y);
    const next = Math.atan2(hy - y, hx - x) / RAD;
    if (Math.abs(next - heading) > 0.4) {
      path.push({ type: "line", from, to: [x, y] });
      [from, heading] = [[x, y], next];
    }
    const move = distance - bar;
    x += ((hx - x) / distance) * move;
    y += ((hy - y) / distance) * move;
    driven.push(driven[driven.length - 1] + move);
  }
  path.push({ type: "line", from, to: [x, y] });
  return {
    path,
    at: (d) => {
      const i = Math.min(Math.floor(d / STEP), driven.length - 2);
      return driven[i] + (driven[i + 1] - driven[i]) * (d / STEP - i);
    },
  };
}

/** Rope or bar with red flags, from the nose of the towed vehicle to the one in front. */
function Towing({ from, length }: { from: number; length: number }) {
  return (
    <g>
      <path d={`M${from - 4} 0h${length + 8}`} stroke={ART.ink} strokeWidth={8} />
      <path d={`M${from - 4} 0h${length + 8}`} stroke={ART.white} strokeWidth={5} />
      <path d={`M${from + length * 0.22} 0l9 15l9 -15ZM${from + length * 0.58} 0l9 15l9 -15Z`} fill={ART.signRed} />
    </g>
  );
}

/**
 * One car and the ways A and B of the photo, one after another. A forbidden way is only drawn; after each way that it has driven
 * the car comes into the picture again, so it never drives through its own double.
 */
export function ways({ car, at, heading = 0, scale, towed, ways: list, renderWorld }: WaysConfig): LiveScene {
  const size = [car.size[0] * scale, car.size[1] * scale] as const;
  const bar = towed ? (towed.rope + towed.size[0] / 2) * scale : 0;
  const half = size[0] / 2;
  const behind = towed ? bar + (towed.size[0] / 2) * scale : 0;
  /** Far enough back to be out of the picture on the left. */
  const outside = (at[0] + half + 10) / Math.cos(heading * RAD);
  const art = <g transform={`scale(${scale})`}>{car.art}</g>;
  // all are drawings of one car (or of the one it tows)
  const copyOf = list[0].id;
  const actors: Copy[] = [];
  const steps: LiveStep[] = [];
  let start = 0;
  let cameIn = true;
  list.forEach((way) => {
    const { id, label, caption, numberRight, blinker } = way;
    const step = { actors: [id], start, label, caption };
    const roll = cameIn ? ROLL : outside;
    const origin = [at[0] - roll * Math.cos(heading * RAD), at[1] - roll * Math.sin(heading * RAD)] as const;
    if (way.forbidden) {
      // only its number and the red way; the car itself belongs to the allowed way
      const keys = [{ t: 0, d: 0, v: 50 }, { t: 1.5, d: ROLL, v: 0 }, { t: start + READING, d: ROLL, v: 0 }];
      const path = drive(origin, heading, [roll, 60]);
      actors.push({ id, copyOf, art: null, size, path, keys, waitsAt: ROLL, numberRight, forbidden: drive(at, heading, way.moves) });
      steps.push({ ...step, still: start + READING / 2, mark: "stop" });
      start += READING;
      return;
    }
    const turns = drive(origin, heading, [roll, ...way.moves]);
    const exit = wayOut(poseAt(turns, pathLength(turns)), half + behind + size[1]);
    const path = drive(origin, heading, [roll, ...way.moves, exit]);
    const total = pathLength(path);
    const [[, first], ...later] = way.speeds ?? [[0, 150]];
    const keys: MotionKey[] =
      cameIn && start === 0
        ? [{ t: 0, d: 0, v: first * 0.75 }]
        : cameIn
          ? [{ t: 0, d: 0, v: 50 }, { t: 1.5, d: roll, v: 0 }, { t: start, d: roll, v: 0 }]
          : [{ t: 0, d: 0, v: 0 }, { t: start - 0.01, d: 0, v: 0 }, { t: start, d: 0.5, v: first }];
    const reach = (d: number, v: number) => {
      const last = keys[keys.length - 1];
      if (d > last.d) keys.push({ t: last.t + (2 * (d - last.d)) / (last.v + v), d, v });
    };
    if (cameIn) reach(roll + 0.65 * first, first);
    for (const [d, v] of later) {
      const last = keys[keys.length - 1];
      reach(roll + d - 60, last.v);
      reach(roll + d + 60, v);
    }
    reach(total, keys[keys.length - 1].v);
    const end = keys[keys.length - 1].t;
    const actor = { id, copyOf, art, size, path, keys, waitsAt: roll, numberRight, blinker };
    actors.push(actor);
    if (towed) {
      const { path: way2, at: follow } = pulled(path, half, bar);
      const times = Array.from({ length: Math.ceil(end / 0.1) + 1 }, (_, i) => Math.min(end, i * 0.1));
      const place = (t: number) => follow(distanceAt(keys, t));
      actors.push({
        id: `${id}-towed`,
        copyOf,
        art: (
          <g transform={`scale(${scale})`}>
            <Towing from={towed.size[0] / 2} length={towed.rope} />
            {towed.art}
          </g>
        ),
        size: [towed.size[0] * scale, towed.size[1] * scale],
        path: way2,
        keys: times.map((t) => {
          const [a, b] = [Math.max(0, t - 0.01), Math.min(end, t + 0.01)];
          return { t, d: place(t), v: (place(b) - place(a)) / (b - a) };
        }),
        waitsAt: follow(roll),
        partOf: id,
        blinker,
      });
    }
    steps.push({ ...step, still: start + Math.min(cameIn ? 2.4 : Infinity, (end - start) / 2), mark: "go" });
    start = end + PAUSE;
    cameIn = false;
  });
  // the double of the car that comes in later lies under the first one
  return { duration: Math.max(...actors.map((a) => a.keys[a.keys.length - 1].t)), renderWorld, actors: actors.reverse(), steps };
}

/** The photo's letter at the end of a way. */
export function Letter({ x, y, name }: At & { name: "A" | "B" }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={25} fill="#dfe3e7" stroke={ART.route} strokeWidth={5} />
      <text y={12} textAnchor="middle" fontSize={34} fontWeight={700} fill={ART.ink}>
        {name}
      </text>
    </g>
  );
}

/** Painted arrow of a lane that drives to the right of the picture. */
export function PaintedArrow({ x, y, way }: At & { way: "ahead" | "aheadRight" | "right" }) {
  return (
    <g transform={`translate(${x} ${y})`} fill={ART.marking}>
      <rect x={-34} y={-3} width={way === "right" ? 44 : 50} height={6} />
      {way !== "right" && <path d="M14 -10L36 0L14 10Z" />}
      {way !== "ahead" && <path d={way === "right" ? "M4 0H10V10H16L7 24L-2 10H4Z" : "M-14 0H-8V10H-2L-11 24L-20 10H-14Z"} />}
    </g>
  );
}

/** Two lanes of a motorway between these edges; everything below is drawn by the scene. */
export const [TOP, MIDDLE, BOTTOM] = [130, 202, 274];
export const LANE = BOTTOM - MIDDLE;

type SlipRoadProps = {
  /** Outer edge line of the extra lane, from the left of the picture; the shoulder and the guardrail follow it. */
  outer: readonly [start: Point, heading: number, moves: readonly Move[]];
  /** The other lines, solid. */
  lines: string;
  /** Where the line between our lane and the extra one is dashed. */
  dashed: Point;
  /** Green between the two roads. */
  island?: string;
  /** Beside the road instead of a guardrail. */
  noRail?: boolean;
  hedge?: boolean;
  trees: readonly (readonly [x: number, y: number, r?: number])[];
  children?: ReactNode;
};

/** A motorway with a lane for getting off or on, below our two lanes. */
export function SlipRoad({ outer: [start, heading, moves], lines, dashed, island, noRail, hedge, trees, children }: SlipRoadProps) {
  const edge = pathData(drive(start, heading, moves));
  const beside = (right: number) => {
    const shifted = moves.map((m): Move => {
      if (typeof m === "number" || "back" in m) return m;
      return [m[0] - Math.sign(m[1]) * right, m[1]];
    });
    const [s, c] = [Math.sin(heading * RAD), Math.cos(heading * RAD)];
    return pathData(drive([start[0] - s * right, start[1] + c * right], heading, shifted));
  };
  return (
    <>
      <rect width={WIDTH} height={HEIGHT} fill={ART.grass} />
      <rect y={TOP} width={WIDTH} height={BOTTOM - TOP} fill={ART.road} />
      <Motorway top={TOP} bottom={BOTTOM} shoulder={0} />
      {hedge && <path d={`M0 ${TOP - 34}H${WIDTH}`} stroke={ART.tree} strokeWidth={22} strokeDasharray="40 3" />}
      <path d={`${edge}L1500 ${BOTTOM - 4}H-60Z`} fill={ART.road} />
      <path d={beside(13)} fill="none" stroke={ART.road} strokeWidth={30} />
      {!noRail && <path d={beside(32)} fill="none" stroke={ART.kerb} strokeWidth={6} />}
      {island && <path d={island} fill={ART.grass} stroke={ART.kerb} strokeWidth={5} />}
      <g fill="none" stroke={ART.marking} strokeWidth={5}>
        <path d={`M0 ${TOP + 6}H${WIDTH}`} />
        <path d={`M6 ${MIDDLE}H${WIDTH}`} strokeDasharray="30 22" />
        <path d={edge} />
        <path d={lines} />
        <path d={`M${dashed[0]} ${BOTTOM}H${dashed[1]}`} strokeWidth={7} strokeDasharray="13 12" />
      </g>
      {trees.map(([x, y, r]) => (
        <Tree key={`${x} ${y}`} x={x} y={y} r={r} />
      ))}
      {children}
    </>
  );
}

/** These people get into the vehicle: they end under its drawing, so they belong to it. */
export function boarding(scene: LiveScene, vehicle: string, people: readonly string[]): LiveScene {
  return {
    ...scene,
    actors: scene.actors.map((actor) => {
      if (!people.includes(actor.id)) return actor;
      const { id, art, size, path, keys, waitsAt } = actor;
      const walker: Walker = { id, art, size, path, keys, waitsAt, onFoot: true, partOf: vehicle };
      return walker;
    }),
  };
}

/** The same scene with another pace for one vehicle: it slows down on its way. */
export function withPace(scene: LiveScene, id: string, pace: (total: number) => readonly MotionKey[]): LiveScene {
  const actors = scene.actors.map((a) => (a.id === id ? { ...a, keys: pace(pathLength(a.path)) } : a));
  return { ...scene, actors, duration: Math.max(...actors.map((a) => a.keys[a.keys.length - 1].t)) };
}

/** Sign 7.2: recommended speed. */
export function RecommendedSpeedSign({ x, y, speed }: At & { speed: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-28} y={-28} width={56} height={56} rx={4} fill="#1f5fc0" stroke={ART.white} strokeWidth={3} />
      <text y={11} textAnchor="middle" fontSize={32} fontWeight={700} fill={ART.white}>
        {speed}
      </text>
    </g>
  );
}

/** White minibus. */
export const WHITE_VAN = {
  art: (
    <>
      <rect x={-74} y={-24} width={152} height={60} rx={14} fill={ART.shadow} />
      <rect x={-76} y={-30} width={152} height={60} rx={13} fill="#f2f4f6" />
      <path d="M38 -24H56Q65 0 56 24H38Z" fill={ART.glass} />
      <path d="M-64 -26H28M-64 26H28" stroke={ART.glass} strokeWidth={4} />
      <path d="M-50 -14V14M-25 -14V14M0 -14V14" stroke="#cfd6dd" strokeWidth={5} />
      <path d="M74 -24V-18M74 18V24" stroke={ART.headlight} strokeWidth={5} />
      <path data-light="brake" d="M-75 -25V-17M-75 17V25" stroke={ART.brake} strokeWidth={5} />
      <g data-light="left" opacity={0} fill={ART.blinker}>
        <circle cx={-70} cy={-26} r={7} />
        <circle cx={67} cy={-26} r={7} />
      </g>
    </>
  ),
  size: [152, 60],
} as const;
