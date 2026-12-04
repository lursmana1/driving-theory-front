import type { ReactNode } from "react";
import { ART, Tree } from "./art";
import { segmentLength, type MotionKey, type Segment } from "./motion";
import type { Walker } from "./people";
import type { LiveActor, LiveScene, LiveStep, LiveText } from "./types";

/**
 * Builds a live ticket on a straight road, seen from above. The photo is turned a quarter: far away in the photo =
 * right in the scene, the photo's right side = the bottom. So "our" lanes are the lower ones and drive to the right.
 */
type Point = readonly [number, number];

/** Moves sideways to `y` between two places on the road, in driving order. */
type Shift = readonly [fromX: number, toX: number, y: number];

/** Free drive from the waiting place: px straight on, or an arc (`sweep` > 0 turns right). */
type Move = number | readonly [r: number, sweep: number];

type Vehicle = {
  id: string;
  art: ReactNode;
  /** Unscaled length and width of the drawing. */
  size: Point;
  /** Where it stands before its turn. */
  x: number;
  y: number;
  /** Drives to the left. */
  oncoming?: boolean;
  shifts?: readonly Shift[];
  /** Instead of `shifts`, for a vehicle that comes from beside the road; -90 = upwards. */
  heading?: number;
  moves?: readonly Move[];
  /** Standing at the start: doesn't roll up to its place. */
  parked?: boolean;
  /** Keeps driving at this speed until its turn, as in a lane change. */
  cruise?: number;
  /** Stops here on its way (a place to drop passengers) until this second, then drives on. */
  pause?: { x: number; until: number };
  speed?: number;
  /** Speed at which it leaves the picture. */
  leaving?: number;
  blinker?: "left" | "right";
  numberRight?: boolean;
  /** Second it starts. */
  go: number;
  /** Left out when it goes together with the vehicle before it. */
  label?: LiveText;
  caption?: LiveText;
};

/** Walks straight along the road (to the right, or to the left when `to` < `x`). */
type Pedestrian = {
  id: string;
  art: ReactNode;
  size: Point;
  x: number;
  y: number;
  to: number;
  onFoot: true;
  numberRight?: boolean;
  label?: LiveText;
  caption?: LiveText;
};

type RoadwayConfig = {
  lane: number;
  /** Lanes to the left (upper) and to the right (lower). */
  oncoming: number;
  ours: number;
  /** y of the line between the two directions; the upper edge when the road is one-way. */
  centreY: number;
  centre?: "solid" | "dashed" | "double";
  /** Country road: edge lines and gravel instead of a kerb. */
  country?: boolean;
  /** The dashed part of our edge line, along a stop. */
  bay?: Point;
  /** Length of the lane lines. */
  dash?: string;
  scale: number;
  grass?: readonly (readonly [x: number, y: number, w: number, h: number])[];
  trees?: readonly (readonly [x: number, y: number, r?: number])[];
  /** Yards and side roads, under the markings. */
  surface?: ReactNode;
  /** Instead of the automatic lane and edge lines. */
  markings?: ReactNode;
  /** Beside and on the road: signs, stops, obstacles. */
  objects?: ReactNode;
  /** In the order of the correct answer. */
  vehicles: readonly (Vehicle | Pedestrian)[];
};

const [WIDTH, HEIGHT] = [1006, 542];
/** A waiting vehicle rolls this far before it stops. */
const ROLL = 38;
const LEAVING = 250;
const WALK_SPEED = 48;
const RAD = Math.PI / 180;

function World({ config }: { config: RoadwayConfig }) {
  const { lane, oncoming, ours, centreY, centre, country, bay, dash = "30 22" } = config;
  const top = centreY - oncoming * lane;
  const bottom = centreY + ours * lane;
  const dividers = Array.from({ length: oncoming + ours - 1 }, (_, i) => top + (i + 1) * lane).filter(
    (y) => oncoming === 0 || y !== centreY,
  );
  return (
    <>
      <rect width={WIDTH} height={HEIGHT} fill={country ? ART.grass : ART.pavement} />
      {config.grass?.map(([x, y, w, h]) => (
        <rect key={`${x} ${y}`} x={x} y={y} width={w} height={h} fill={ART.grass} />
      ))}
      {country && <rect y={top - 26} width={WIDTH} height={bottom - top + 52} fill="#a89c80" />}
      <rect
        x={-10}
        y={top}
        width={WIDTH + 20}
        height={bottom - top}
        fill={ART.road}
        stroke={country ? "none" : ART.kerb}
        strokeWidth={7}
      />
      {config.surface}
      <g stroke={ART.marking} strokeWidth={5}>
        {config.markings}
        {!config.markings && dividers.map((y) => (
          <path key={y} d={`M6 ${y}H${WIDTH}`} strokeDasharray={dash} />
        ))}
        {centre === "double" ? (
          <path d={`M0 ${centreY - 5}H${WIDTH}M0 ${centreY + 5}H${WIDTH}`} strokeWidth={4} />
        ) : (
          centre && <path d={`M6 ${centreY}H${WIDTH}`} strokeDasharray={centre === "dashed" ? dash : undefined} />
        )}
        {country && !config.markings && <path d={`M0 ${top + 6}H${WIDTH}`} />}
        {country && !config.markings && <path d={`M0 ${bottom - 6}H${bay ? `${bay[0]}M${bay[1]} ${bottom - 6}H` : ""}${WIDTH}`} />}
        {bay && <path d={`M${bay[0] + 12} ${bottom - 6}H${bay[1]}`} strokeDasharray="20 14" />}
      </g>
      {config.trees?.map(([x, y, r]) => (
        <Tree key={`${x} ${y}`} x={x} y={y} r={r} />
      ))}
      {config.objects}
    </>
  );
}

/** Straight on, with an S of two equal arcs for each shift. */
function route(v: Vehicle, startX: number, exitX: number): Segment[] {
  const dir = v.oncoming ? -1 : 1;
  const path: Segment[] = [];
  let [x, y] = [startX, v.y];
  const straight = (to: number) => {
    if ((to - x) * dir > 0) path.push({ type: "line", from: [x, y], to: [to, y] });
    x = to;
  };
  for (const [fromX, toX, toY] of v.shifts ?? []) {
    straight(fromX);
    const side = Math.sign(toY - y);
    const length = Math.abs(toX - fromX);
    const angle = (2 * Math.atan(Math.abs(toY - y) / length)) / RAD;
    const r = length / (2 * Math.sin(angle * RAD));
    const sweep = side * dir * angle;
    path.push(
      { type: "arc", center: [fromX, y + side * r], r, from: -90 * side, to: -90 * side + sweep },
      { type: "arc", center: [toX, toY - side * r], r, from: 90 * side + sweep, to: 90 * side },
    );
    [x, y] = [toX, toY];
  }
  straight(exitX);
  return path;
}

/** The free drive: from `roll` px before the waiting place until it has left the picture. */
function freeRoute(v: Vehicle, roll: number, exit: number): Segment[] {
  const path: Segment[] = [];
  let heading = v.heading ?? 0;
  const [dx, dy] = [Math.cos(heading * RAD), Math.sin(heading * RAD)];
  let [x, y] = [v.x - roll * dx, v.y - roll * dy];
  const straight = (length: number) => {
    const to = [x + length * Math.cos(heading * RAD), y + length * Math.sin(heading * RAD)] as const;
    path.push({ type: "line", from: [x, y], to });
    [x, y] = to;
  };
  if (roll) straight(roll);
  for (const move of v.moves ?? []) {
    if (typeof move === "number") {
      straight(move);
      continue;
    }
    const [r, sweep] = move;
    const from = heading - Math.sign(sweep) * 90;
    const center = [x - r * Math.cos(from * RAD), y - r * Math.sin(from * RAD)] as const;
    path.push({ type: "arc", center, r, from, to: from + sweep });
    heading += sweep;
    x = center[0] + r * Math.cos((from + sweep) * RAD);
    y = center[1] + r * Math.sin((from + sweep) * RAD);
  }
  // leaves to the right or upwards
  straight(Math.cos(heading * RAD) > 0.5 ? WIDTH + exit - x : y + exit);
  return path;
}

function walker(v: Pedestrian, scale: number): Walker {
  const total = Math.abs(v.to - v.x);
  return {
    id: v.id,
    onFoot: true,
    art: <g transform={`scale(${scale})`}>{v.art}</g>,
    size: [v.size[0] * scale, v.size[1] * scale],
    path: [{ type: "line", from: [v.x, v.y], to: [v.to, v.y] }],
    keys: [
      { t: 0, d: 0, v: WALK_SPEED },
      { t: (total - 12) / WALK_SPEED, d: total - 12, v: WALK_SPEED },
      { t: (total + 12) / WALK_SPEED, d: total, v: 0 },
    ],
    waitsAt: 0,
    numberRight: v.numberRight,
  };
}

/** Distance along the path at the straight place `x`. */
function distanceTo(path: readonly Segment[], x: number): number {
  let d = 0;
  for (const s of path) {
    if (s.type === "line" && (x - s.from[0]) * (x - s.to[0]) <= 0) return d + Math.abs(x - s.from[0]);
    d += segmentLength(s);
  }
  return d;
}

function timing(v: Vehicle, path: readonly Segment[], roll: number): MotionKey[] {
  const { go, speed = 170, leaving = Math.max(speed, LEAVING), cruise, pause } = v;
  const total = path.reduce((sum, s) => sum + segmentLength(s), 0);
  const lastArc = path.findLastIndex((s) => s.type === "arc");
  const turned = path.slice(0, lastArc + 1).reduce((sum, s) => sum + segmentLength(s), 0);
  const keys: MotionKey[] = cruise
    ? [{ t: 0, d: 0, v: cruise }]
    : [{ t: 0, d: 0, v: go === 0 ? speed * 0.75 : roll && 50 }];
  if (cruise && go) keys.push({ t: go, d: cruise * go, v: cruise });
  if (!cruise && go) {
    if (roll) keys.push({ t: 1.5, d: roll, v: 0 });
    keys.push({ t: go, d: roll, v: 0 });
  }
  const moveTo = (d: number, to: number) => {
    const last = keys[keys.length - 1];
    if (d > last.d) keys.push({ t: last.t + (2 * (d - last.d)) / (last.v + to), d, v: to });
  };
  moveTo(keys[keys.length - 1].d + 0.65 * speed, speed);
  if (pause) {
    const stop = distanceTo(path, pause.x);
    moveTo(stop - 0.7 * speed, speed);
    moveTo(stop, 0);
    keys.push({ t: pause.until, d: stop, v: 0 });
  } else {
    moveTo(turned, speed);
  }
  moveTo(Math.min(total, keys[keys.length - 1].d + LEAVING), leaving);
  moveTo(total, leaving);
  return keys;
}

export function roadway(config: RoadwayConfig): LiveScene {
  const actors = config.vehicles.map((v): LiveActor => {
    if ("onFoot" in v) return walker(v, config.scale);
    const size = [v.size[0] * config.scale, v.size[1] * config.scale] as const;
    const roll = v.parked || v.cruise ? 0 : ROLL;
    const exit = size[0] / 2 + 10;
    const path = v.moves
      ? freeRoute(v, roll, exit)
      : route(v, v.oncoming ? v.x + roll : v.x - roll, v.oncoming ? -exit : WIDTH + exit);
    return {
      id: v.id,
      art: <g transform={`scale(${config.scale})`}>{v.art}</g>,
      size,
      path,
      keys: timing(v, path, roll),
      waitsAt: roll,
      blinker: v.blinker,
      numberRight: v.numberRight,
    };
  });
  const steps: (LiveStep & { actors: string[] })[] = [];
  for (const v of config.vehicles) {
    if (v.label && v.caption) {
      // the first turn is there from the start, even when its vehicle stands for a moment
      const go = "onFoot" in v ? 0 : v.go;
      const start = steps.length === 0 ? 0 : go;
      steps.push({ actors: [v.id], start, still: go + 1.5, label: v.label, caption: v.caption });
    } else {
      steps[steps.length - 1].actors.push(v.id);
    }
  }
  return {
    duration: Math.max(...actors.map((a) => a.keys[a.keys.length - 1].t)),
    renderWorld: () => <World config={config} />,
    actors,
    steps,
  };
}
