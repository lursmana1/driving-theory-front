import type { ReactNode } from "react";
import { ART, Tree } from "./art";
import {
  distanceAt,
  drive,
  HEIGHT,
  pathData,
  pathLength,
  poseAt,
  RAD,
  segmentLength,
  WIDTH,
  type MotionKey,
  type Move,
  type Point,
  type Segment,
} from "./motion";
import type { Walker } from "./people";
import type { LiveActor, LiveScene, LiveStep, LiveText } from "./types";

/**
 * Builds a live ticket on a straight road, seen from above. The photo is turned a quarter: far away in the photo =
 * right in the scene, the photo's right side = the bottom. So "our" lanes are the lower ones and drive to the right.
 */

/** Moves sideways to `y` between two places on the road, in driving order. */
type Shift = readonly [fromX: number, toX: number, y: number];

/** The whole road turns by `sweep` degrees at `x`, to the right (down) or with a minus to the left; `r` on the centre line. */
type Bend = { x: number; r: number; sweep: number };

/** There to be followed or overtaken: drives in the first turn, without a number and a route. */
export type Traffic = LiveActor & { traffic: true };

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
  /** The overtaking it must not do, given like `shifts`: drawn in red, never driven. `[]`: its own lane is red. */
  forbidden?: readonly Shift[];
  /** The turn or reversing it must not do, as free moves from its place: drawn in red, never driven. */
  wrongMoves?: readonly Move[];
  /** Drives behind the vehicle with this id and keeps the distance between their places (`cruise`, `speed` from there). */
  follows?: string;
  /** It comes up this many px to that distance first. */
  closing?: number;
  /** Doesn't get any further than its waiting place. */
  stays?: boolean;
  traffic?: true;
  /**
   * Free drive from the waiting place instead of `shifts`: out of a yard (`heading` -90 = upwards), a U-turn, in reverse.
   * Then straight on out of the picture.
   */
  heading?: number;
  moves?: readonly Move[];
  /** One of several drawings of the same car, one per direction; they stand exactly on top of each other. */
  copyOf?: string;
  /** Standing at the start: doesn't roll up to its place. */
  parked?: boolean;
  /** Keeps driving at this speed until its turn, as in a lane change. */
  cruise?: number;
  /** Brakes and stops here for good, as at a red light. */
  haltsAt?: number;
  /** Stops here on its way (a place to drop passengers) until this second, then drives on. */
  pause?: { x: number; until: number };
  speed?: number;
  /** Speed at which it leaves the picture. */
  leaving?: number;
  blinker?: "left" | "right";
  numberRight?: boolean;
  /** Second it starts. */
  go: number;
  /** Second its step starts, when that isn't `go`. */
  shownFrom?: number;
  mark?: LiveStep["mark"];
  /** Second of the still picture, when `go` + 1.5 isn't the best. */
  still?: number;
  /** Left out when it goes together with the vehicle before it. */
  label?: LiveText;
  caption?: LiveText;
};

/** Walks straight along the road (to the right, or to the left when `to` < `x`); `across`: over it, from `y` to `to`. */
type Pedestrian = {
  id: string;
  art: ReactNode;
  size: Point;
  x: number;
  y: number;
  to: number;
  onFoot: true;
  across?: true;
  traffic?: true;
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
  bend?: Bend;
  /** From here on the drivers can't see the road (behind the crest or the bend): px along the road, hatched. */
  hiddenFrom?: number;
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

/** Someone who may not go is shown this many seconds. */
const STAYING = 3.4;
/** Whoever has stopped for a red light is shown this many seconds. */
const HALTED = 2.4;
/** A follower has closed up after this many seconds. */
const CLOSING_TIME = 1.8;
/** A waiting vehicle rolls this far before it stops. */
const ROLL = 38;
const LEAVING = 250;
/** Stands this long before it drives the other way. */
const GEAR_CHANGE = 0.5;
const WALK_SPEED = 48;

/** From `x`, `y` straight on, round the bend and `exit` px out of the picture. */
function ahead([x, y]: Point, { bend, centreY }: RoadwayConfig, exit: number): Segment[] {
  if (!bend) return [{ type: "line", from: [x, y], to: [WIDTH + exit, y] }];
  const side = Math.sign(bend.sweep);
  const r = bend.r + side * (centreY - y);
  const center = [bend.x, centreY + side * bend.r] as const;
  const to = -90 * side + bend.sweep;
  const [dx, dy] = [Math.cos(bend.sweep * RAD), Math.sin(bend.sweep * RAD)];
  const end = [center[0] + r * Math.cos(to * RAD), center[1] + r * Math.sin(to * RAD)] as const;
  const left = Math.min((WIDTH + exit - end[0]) / dx, ((side > 0 ? HEIGHT + exit : -exit) - end[1]) / dy);
  return [
    { type: "line", from: [x, y], to: [bend.x, y] },
    { type: "arc", center, r, from: -90 * side, to },
    { type: "line", from: end, to: [end[0] + left * dx, end[1] + left * dy] },
  ];
}

/** The path without its first `d` px. */
function cut(path: readonly Segment[], d: number): Segment[] {
  const [first, ...rest] = path;
  const length = segmentLength(first);
  if (d >= length) return cut(rest, d - length);
  const p = d / length;
  if (first.type === "arc") return [{ ...first, from: first.from + (first.to - first.from) * p }, ...rest];
  const { from, to } = first;
  return [{ ...first, from: [from[0] + (to[0] - from[0]) * p, from[1] + (to[1] - from[1]) * p] }, ...rest];
}

function HiddenRoad({ config }: { config: RoadwayConfig }) {
  const { lane, oncoming, ours, centreY, hiddenFrom = 0 } = config;
  const middle = centreY + ((ours - oncoming) * lane) / 2;
  const d = pathData(cut(ahead([0, middle], config, 300), hiddenFrom));
  const width = (ours + oncoming) * lane - 16;
  return (
    <g fill="none" strokeWidth={width}>
      <path d={d} stroke={ART.ink} opacity={0.45} />
      <path d={d} stroke={ART.white} strokeDasharray="6 16" opacity={0.2} />
    </g>
  );
}

/** A country road with a bend. */
function BendWorld({ config }: { config: RoadwayConfig }) {
  const { lane, oncoming, ours, centreY, centre, dash = "30 22" } = config;
  const [top, bottom] = [centreY - oncoming * lane, centreY + ours * lane];
  const line = (y: number) => pathData(ahead([-10, y], config, 300));
  const dividers = Array.from({ length: oncoming + ours - 1 }, (_, i) => top + (i + 1) * lane);
  return (
    <>
      <rect width={WIDTH} height={HEIGHT} fill={ART.grass} />
      <g fill="none">
        <path d={line((top + bottom) / 2)} stroke="#a89c80" strokeWidth={bottom - top + 52} />
        <path d={line((top + bottom) / 2)} stroke={ART.road} strokeWidth={bottom - top} />
        <g stroke={ART.marking} strokeWidth={5}>
          <path d={line(top + 6)} />
          <path d={line(bottom - 6)} />
          {dividers.map((y) => (
            <path key={y} d={line(y)} strokeDasharray={y === centreY && centre === "solid" ? undefined : dash} />
          ))}
        </g>
      </g>
      {config.hiddenFrom && <HiddenRoad config={config} />}
      {config.trees?.map(([x, y, r]) => (
        <Tree key={`${x} ${y}`} x={x} y={y} r={r} />
      ))}
      {config.objects}
    </>
  );
}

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
      {config.hiddenFrom && <HiddenRoad config={config} />}
      {config.trees?.map(([x, y, r]) => (
        <Tree key={`${x} ${y}`} x={x} y={y} r={r} />
      ))}
      {config.objects}
    </>
  );
}

/** Straight on, with an S of two equal arcs for each shift. */
function route(v: Vehicle, startX: number, exitX: number, config?: RoadwayConfig): Segment[] {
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
  if (config?.bend && exitX > config.bend.x) return [...path, ...ahead([x, y], config, exitX - WIDTH)];
  straight(exitX);
  return path;
}

/** The red route: ends soon after it is back in its lane, or goes on out of the picture. */
function wrongWay(v: Vehicle, exit: number, config: RoadwayConfig): Segment[] | undefined {
  if (!v.forbidden) return undefined;
  const last = v.forbidden.at(-1);
  return route({ ...v, shifts: v.forbidden }, v.x, last?.[2] === v.y ? last[1] + 30 : WIDTH + exit, config);
}

/** The free drive: from `roll` px before the waiting place until it has left the picture. */
function freeRoute(v: Vehicle, roll: number, exit: number): Segment[] {
  const heading = v.heading ?? (v.oncoming ? 180 : 0);
  const start = [v.x - roll * Math.cos(heading * RAD), v.y - roll * Math.sin(heading * RAD)] as const;
  const moves = [...(roll ? [roll] : []), ...(v.moves ?? [])];
  const path = drive(start, heading, moves);
  const { x, y, heading: last } = poseAt(path, pathLength(path));
  const [dx, dy] = [Math.cos(last * RAD), Math.sin(last * RAD)];
  if (dx > 0.5) return drive(start, heading, [...moves, WIDTH + exit - x]);
  if (dx < -0.5) return drive(start, heading, [...moves, x + exit]);
  return drive(start, heading, [...moves, dy > 0 ? HEIGHT + exit - y : y + exit]);
}

function walker(v: Pedestrian, scale: number): Walker {
  const total = Math.abs(v.to - (v.across ? v.y : v.x));
  return {
    id: v.id,
    onFoot: true,
    art: <g transform={`scale(${scale})`}>{v.art}</g>,
    size: [v.size[0] * scale, v.size[1] * scale],
    path: [{ type: "line", from: [v.x, v.y], to: v.across ? [v.x, v.to] : [v.to, v.y] }],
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
  const { go, speed = 170, leaving = Math.max(speed, LEAVING), cruise, pause, haltsAt } = v;
  if (v.stays) {
    const keys = [{ t: 0, d: 0, v: roll && 50 }, { t: 1.5, d: roll, v: 0 }];
    return [...keys, { t: go + STAYING, d: roll, v: 0 }];
  }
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
  if (haltsAt !== undefined) {
    const stop = distanceTo(path, haltsAt);
    const before = keys[keys.length - 1];
    moveTo(stop - 0.8 * before.v, before.v);
    moveTo(stop, 0);
    return [...keys, { t: keys[keys.length - 1].t + HALTED, d: stop, v: 0 }];
  }
  // it stands where it changes between reverse and forwards
  let driven = 0;
  path.slice(1).forEach((s, i) => {
    driven += segmentLength(path[i]);
    if (s.back === path[i].back || driven <= keys[keys.length - 1].d) return;
    const [from, slow] = [keys[keys.length - 1].d, speed * 0.6];
    moveTo(Math.min(from + 0.5 * slow, (from + driven) / 2), slow);
    moveTo(driven - 0.5 * slow, slow);
    moveTo(driven, 0);
    keys.push({ t: keys[keys.length - 1].t + GEAR_CHANGE, d: driven, v: 0 });
  });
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

/** Same drive as the one in front, until it has left the picture too; `closing`: px it comes nearer on the way. */
function following(lead: readonly MotionKey[], closing: number, path: readonly Segment[]): MotionKey[] {
  const times = [...new Set([...lead.map((k) => k.t), CLOSING_TIME])].sort((a, b) => a - b);
  const keys = times.map((t): MotionKey => {
    const left = Math.max(0, 1 - t / CLOSING_TIME);
    const v = (distanceAt(lead, t + 0.001) - distanceAt(lead, Math.max(0, t - 0.001))) / (t ? 0.002 : 0.001);
    return {
      t,
      d: distanceAt(lead, t) + closing * (1 - left * left),
      v: (lead.find((k) => k.t === t)?.v ?? v) + (2 * closing * left) / CLOSING_TIME,
    };
  });
  const last = keys[keys.length - 1];
  const total = pathLength(path);
  if (last.v === 0) return keys; // stands behind it
  return total > last.d ? [...keys, { t: last.t + (total - last.d) / last.v, d: total, v: last.v }] : keys;
}

export function roadway(config: RoadwayConfig): LiveScene {
  const first = config.vehicles.find((v) => v.label)?.id;
  const keysOf = (v: Vehicle, path: readonly Segment[], roll: number): MotionKey[] => {
    const lead = config.vehicles.find((other) => other.id === v.follows);
    if (!lead || "onFoot" in lead) return timing(v, path, roll);
    const { keys, waitsAt } = build(lead);
    return following(keys, roll - waitsAt, path);
  };
  const build = (v: Vehicle): LiveActor => {
    const size = [v.size[0] * config.scale, v.size[1] * config.scale] as const;
    const roll = v.follows ? (v.closing ?? 0) : v.parked || v.cruise ? 0 : ROLL;
    const exit = size[0] / 2 + 10;
    const path = v.moves
      ? freeRoute(v, roll, exit)
      : route(v, v.oncoming ? v.x + roll : v.x - roll, v.oncoming ? -exit : WIDTH + exit, config);
    return {
      id: v.id,
      art: <g transform={`scale(${config.scale})`}>{v.art}</g>,
      size,
      path,
      keys: keysOf(v, path, roll),
      waitsAt: roll,
      blinker: v.blinker,
      numberRight: v.numberRight,
      ...(v.forbidden && { forbidden: wrongWay(v, exit, config) }),
      ...(v.wrongMoves && { forbidden: drive([v.x, v.y], v.heading ?? (v.oncoming ? 180 : 0), v.wrongMoves) }),
      ...(v.copyOf && { copyOf: v.copyOf }),
    };
  };
  const actors = config.vehicles.map((v): LiveActor | Traffic => {
    const actor = "onFoot" in v ? walker(v, config.scale) : build(v);
    return v.traffic ? { ...actor, traffic: true, partOf: first } : actor;
  });
  const steps: (LiveStep & { actors: string[] })[] = [];
  for (const v of config.vehicles) {
    if (v.traffic) continue;
    if (v.label && v.caption) {
      // the first turn is there from the start, even when its vehicle stands for a moment
      const go = "onFoot" in v ? 0 : (v.shownFrom ?? v.go);
      const start = steps.length === 0 ? 0 : go;
      const { mark, still = go + 1.5 } = "onFoot" in v ? {} : v;
      steps.push({ actors: [v.id], start, still, label: v.label, caption: v.caption, ...(mark && { mark }) });
    } else {
      steps[steps.length - 1].actors.push(v.id);
    }
  }
  return {
    duration: Math.max(...actors.map((a) => a.keys[a.keys.length - 1].t)),
    renderWorld: () => (config.bend ? <BendWorld config={config} /> : <World config={config} />),
    // the copy that drives first is drawn last, on top of the others
    actors: actors.some((a) => "copyOf" in a) ? actors.reverse() : actors,
    steps,
  };
}
