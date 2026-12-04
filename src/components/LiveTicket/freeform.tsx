import type { ReactNode } from "react";
import { timing, turns } from "./crossroad";
import { drive, HEIGHT, poseAt, RAD, segmentLength, WIDTH, type Move, type Segment } from "./motion";
import type { LiveActor, LiveScene, LiveStep, LiveText } from "./types";

/** Live tickets whose roads don't meet at right angles: routes and kerbs are straight lines joined by arcs. */
export type Point = readonly [number, number];
/** Degrees as in SVG: 0 = right, 90 = down. */
export type Line = { at: Point; heading: number };

/** A waiting vehicle rolls this far before it stops. */
export const ROLL = 38;
/** A turn in which nobody drives stays this long, so its caption can be read. */
const READING = 3.5;

/** The point `ahead` px along a line and `right` px to the right of it. */
export function along({ at: [x, y], heading }: Line, ahead: number, right = 0): Point {
  const [c, s] = [Math.cos(heading * RAD), Math.sin(heading * RAD)];
  return [x + c * ahead - s * right, y + s * ahead + c * right];
}

export const beside = (line: Line, right: number): Line => ({ ...line, at: along(line, 0, right) });

/** Drives the lines one after another; `radii[i]` rounds the corner between lines i and i + 1. Ends `length` px after the last corner. */
export function chain(lines: readonly Line[], radii: readonly number[], length: number): Segment[] {
  const path: Segment[] = [];
  let from = lines[0].at;
  radii.forEach((r, i) => {
    const [a, b] = [lines[i], lines[i + 1]];
    const turn = ((b.heading - a.heading + 540) % 360) - 180;
    const s = Math.sin(turn * RAD);
    const [dx, dy] = [b.at[0] - from[0], b.at[1] - from[1]];
    const [c2, s2] = [Math.cos(b.heading * RAD), Math.sin(b.heading * RAD)];
    const corner = (dx * s2 - dy * c2) / s;
    const straight = corner - r * Math.tan(Math.abs(turn / 2) * RAD);
    if (straight < -0.01) throw new Error(`No room for the arc after line ${i}`);
    const start = along({ at: from, heading: a.heading }, straight);
    if (straight > 0.01) path.push({ type: "line", from, to: start });
    const side = Math.sign(turn);
    const center = along({ at: start, heading: a.heading }, 0, side * r);
    const angle = a.heading - side * 90;
    path.push({ type: "arc", center, r, from: angle, to: angle + turn });
    from = along({ at: center, heading: angle + turn }, r);
  });
  path.push({ type: "line", from, to: along({ at: from, heading: lines[lines.length - 1].heading }, length) });
  return path;
}

export type FreeVehicle = {
  id: string;
  art: ReactNode;
  size: Point;
  /** The first line starts `ROLL` px before the place where the vehicle stands. */
  lines: readonly Line[];
  radii: readonly number[];
  speed?: number;
  blinker?: "left" | "right";
  numberRight?: boolean;
  /** Never drives; `go` is then the second its turn starts. */
  stays?: boolean;
  /** One of several drawings of the same car, one per direction; they stand exactly on top of each other. */
  copyOf?: string;
  /** The way it must not take, drawn in red. */
  forbidden?: readonly Segment[];
  go: number;
  mark?: LiveStep["mark"];
  label?: LiveText;
  caption?: LiveText;
};

/** Until the whole vehicle is out of the picture. */
function wayOut({ at: [x, y], heading }: Line, half: number): number {
  const [c, s] = [Math.cos(heading * RAD), Math.sin(heading * RAD)];
  const toX = c > 0 ? (WIDTH + half - x) / c : c < 0 ? (-half - x) / c : Infinity;
  const toY = s > 0 ? (HEIGHT + half - y) / s : s < 0 ? (-half - y) / s : Infinity;
  return Math.min(toX, toY);
}

export function freeform(config: {
  scale: number;
  renderWorld: LiveScene["renderWorld"];
  /** In the order of the correct answer. */
  vehicles: readonly FreeVehicle[];
}): LiveScene {
  const actors = config.vehicles.map((v): LiveActor => {
    const size = [v.size[0] * config.scale, v.size[1] * config.scale] as const;
    const last = v.lines[v.lines.length - 1];
    const bends = chain(v.lines, v.radii, 0).slice(0, -1);
    const turned = bends.reduce((sum, s) => sum + segmentLength(s), 0);
    const end = chain(v.lines, v.radii, 1)[bends.length];
    const exit = wayOut({ at: end.type === "line" ? end.from : last.at, heading: last.heading }, size[0] / 2 + size[1]);
    const path = chain(v.lines, v.radii, exit);
    return {
      id: v.id,
      art: <g transform={`scale(${config.scale})`}>{v.art}</g>,
      size,
      path,
      keys: v.stays
        ? [{ t: 0, d: 0, v: 50 }, { t: 1.5, d: ROLL, v: 0 }, { t: v.go + READING, d: ROLL, v: 0 }]
        : timing(v.go, 0, turned + exit, turned, v.speed ?? 125),
      waitsAt: ROLL,
      blinker: v.blinker,
      numberRight: v.numberRight,
      ...(v.forbidden && { forbidden: v.forbidden }),
      ...(v.copyOf && { copyOf: v.copyOf }),
    };
  });
  return {
    duration: Math.max(...actors.map((a) => a.keys[a.keys.length - 1].t)),
    renderWorld: config.renderWorld,
    // the copy that drives first is drawn last, on top of the others
    actors: actors.some((a) => "copyOf" in a) ? actors.reverse() : actors,
    steps: turns(config.vehicles),
  };
}

/** A finished scene with the way this vehicle must not take, from its place: drawn in red, never driven. */
export function withWrongWay(scene: LiveScene, id: string, moves: readonly Move[]): LiveScene {
  return {
    ...scene,
    actors: scene.actors.map((actor) => {
      if (actor.id !== id) return actor;
      const { x, y, heading } = poseAt(actor.path, actor.waitsAt);
      return { ...actor, forbidden: drive([x, y], heading, moves) };
    }),
  };
}
