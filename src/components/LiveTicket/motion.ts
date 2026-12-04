/** Pure geometry and timing of live tickets: where a vehicle is at time t. Units: scene px, seconds, degrees. */

/** Scene size in px, the same as the ticket photos. */
export const [WIDTH, HEIGHT] = [1006, 542];
export const RAD = Math.PI / 180;

export type Point = readonly [number, number];

/**
 * `arc`: degrees as in SVG (0 = right, 90 = down); `to < from` turns left (counter-clockwise on screen).
 * `back`: the vehicle drives this part in reverse, so it faces the other way.
 */
export type Segment = (
  | { type: "line"; from: Point; to: Point }
  | { type: "arc"; center: Point; r: number; from: number; to: number }
) & { back?: true };

/** At time `t` the vehicle has driven `d` px along its path at speed `v` (px/s). */
export type MotionKey = { t: number; d: number; v: number };

export type Pose = { x: number; y: number; heading: number };

export function segmentLength(s: Segment): number {
  return s.type === "line"
    ? Math.hypot(s.to[0] - s.from[0], s.to[1] - s.from[1])
    : Math.abs(s.to - s.from) * RAD * s.r;
}

export function pathLength(path: readonly Segment[]): number {
  return path.reduce((sum, s) => sum + segmentLength(s), 0);
}

function poseOn(s: Segment, d: number): Pose {
  const pose = travelOn(s, d);
  return s.back ? { ...pose, heading: pose.heading + 180 } : pose;
}

/** `heading` = the direction of travel. */
function travelOn(s: Segment, d: number): Pose {
  const p = d / segmentLength(s);
  if (s.type === "line") {
    const dx = s.to[0] - s.from[0];
    const dy = s.to[1] - s.from[1];
    return { x: s.from[0] + dx * p, y: s.from[1] + dy * p, heading: Math.atan2(dy, dx) / RAD };
  }
  const angle = s.from + (s.to - s.from) * p;
  return {
    x: s.center[0] + s.r * Math.cos(angle * RAD),
    y: s.center[1] + s.r * Math.sin(angle * RAD),
    heading: angle + (s.to > s.from ? 90 : -90),
  };
}

/** Position and direction after `d` px (kept inside the path). */
export function poseAt(path: readonly Segment[], d: number): Pose {
  let left = Math.max(0, d);
  let end: Pose | undefined;
  for (const s of path) {
    const length = segmentLength(s);
    if (length === 0) continue;
    // after a U-turn 90° would follow -270°: the same direction, but the browser would spin the drawing between them
    const round = end ? 360 * Math.round((end.heading - poseOn(s, 0).heading) / 360) : 0;
    const pose = poseOn(s, Math.min(left, length));
    end = { ...pose, heading: pose.heading + round };
    if (left <= length) return end;
    left -= length;
  }
  return end!;
}

/** Drive straight on (px), or along an arc (`sweep` > 0 turns right). */
type Forward = number | readonly [r: number, sweep: number];
/** In reverse, `back` is given as seen in the direction of travel. */
export type Move = Forward | { back: readonly Forward[] };

/** The path of these moves, one after another. */
export function drive(start: Point, startHeading: number, moves: readonly Move[]): Segment[] {
  const path: Segment[] = [];
  let [x, y] = start;
  let heading = startHeading;
  const go = (move: Forward, back?: true) => {
    if (typeof move === "number") {
      const to = [x + move * Math.cos(heading * RAD), y + move * Math.sin(heading * RAD)] as const;
      path.push({ type: "line", from: [x, y], to, ...(back && { back }) });
      [x, y] = to;
      return;
    }
    const [r, sweep] = move;
    const from = heading - Math.sign(sweep) * 90;
    const center = [x - r * Math.cos(from * RAD), y - r * Math.sin(from * RAD)] as const;
    path.push({ type: "arc", center, r, from, to: from + sweep, ...(back && { back }) });
    heading += sweep;
    x = center[0] + r * Math.cos((from + sweep) * RAD);
    y = center[1] + r * Math.sin((from + sweep) * RAD);
  };
  for (const move of moves) {
    if (typeof move === "object" && "back" in move) {
      heading += 180;
      move.back.forEach((m) => go(m, true));
      heading -= 180;
    } else {
      go(move);
    }
  }
  return path;
}

/** Distance at time `t`: smooth between the keys, so a vehicle never jumps or changes speed at once. */
export function distanceAt(keys: readonly MotionKey[], t: number): number {
  if (t <= keys[0].t) return keys[0].d;
  for (let i = 1; i < keys.length; i += 1) {
    const a = keys[i - 1];
    const b = keys[i];
    if (t > b.t) continue;
    const h = b.t - a.t;
    const u = (t - a.t) / h;
    const u2 = u * u;
    const u3 = u2 * u;
    return (
      (2 * u3 - 3 * u2 + 1) * a.d +
      (u3 - 2 * u2 + u) * h * a.v +
      (3 * u2 - 2 * u3) * b.d +
      (u3 - u2) * h * b.v
    );
  }
  return keys[keys.length - 1].d;
}

/** SVG path data of the route. */
export function pathData(path: readonly Segment[]): string {
  return path
    .map((s, i) => {
      const start = poseOn(s, 0);
      const end = poseOn(s, segmentLength(s));
      const move = i === 0 ? `M${start.x} ${start.y}` : "";
      return s.type === "line"
        ? `${move}L${end.x} ${end.y}`
        : `${move}A${s.r} ${s.r} 0 0 ${s.to > s.from ? 1 : 0} ${end.x} ${end.y}`;
    })
    .join("");
}
