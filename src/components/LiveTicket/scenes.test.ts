import { describe, expect, it } from "vitest";
import { LIVE_TICKETS } from "@/CONSTS/liveTickets";
import { distanceAt, HEIGHT, pathLength, poseAt, RAD, segmentLength, WIDTH } from "./motion";
import type { LiveActor } from "./types";

type Corner = [number, number];

function corners(actor: LiveActor, time: number): Corner[] {
  const { x, y, heading } = poseAt(actor.path, distanceAt(actor.keys, time));
  const [c, s] = [Math.cos(heading * RAD), Math.sin(heading * RAD)];
  const [l, w] = [actor.size[0] / 2, actor.size[1] / 2];
  return [[l, w], [l, -w], [-l, -w], [-l, w]].map(([a, b]) => [x + a * c - b * s, y + a * s + b * c]);
}

/** Gap between two rectangles along their own sides; negative = they overlap. */
function gap(a: Corner[], b: Corner[]): number {
  let best = -Infinity;
  for (const r of [a, b]) {
    for (const [p, q] of [[r[0], r[1]], [r[1], r[2]]]) {
      const n = Math.hypot(q[0] - p[0], q[1] - p[1]);
      const axis = [(q[0] - p[0]) / n, (q[1] - p[1]) / n];
      const [u, v] = [a, b].map((z) => z.map((k) => k[0] * axis[0] + k[1] * axis[1]));
      best = Math.max(best, Math.min(...u) - Math.max(...v), Math.min(...v) - Math.max(...u));
    }
  }
  return best;
}

const outside = (c: Corner[]) =>
  c.every(([x]) => x <= 0) || c.every(([x]) => x >= WIDTH) || c.every(([, y]) => y <= 0) || c.every(([, y]) => y >= HEIGHT);

/** Pedestrians may stop on the far pavement, whole inside the picture. */
const onFoot = (actor: LiveActor) => "onFoot" in actor;
const inside = (c: Corner[]) => c.every(([x, y]) => x > 0 && x < WIDTH && y > 0 && y < HEIGHT);

/** The double that carries the number of a vehicle's second turn drives exactly where the vehicle does. */
const isDouble = (a: LiveActor, b: LiveActor) => "secondTurnOf" in a && a.secondTurnOf === b.id;
/** There to be followed or overtaken: belongs to a turn, but is a vehicle of its own. */
const isTraffic = (actor: LiveActor) => "traffic" in actor;
const isPartOf = (a: LiveActor, b: LiveActor) => a.partOf === b.id && !isTraffic(a);
/** Drawings of one car, one per direction, stand on top of each other. */
const areCopies = (a: LiveActor, b: LiveActor) => "copyOf" in a && "copyOf" in b && a.copyOf === b.copyOf;

describe.each(Object.keys(LIVE_TICKETS))("live ticket %s", (id) => {
  it("shows one turn per vehicle, in time order", async () => {
    const { default: scene } = await LIVE_TICKETS[id]();
    expect(scene.steps.flatMap((s) => s.actors).sort()).toEqual(
      scene.actors.filter((a) => !a.partOf).map((a) => a.id).sort(),
    );
    scene.steps.forEach((s, i) => {
      expect(s.still).toBeGreaterThan(s.start);
      expect(s.still).toBeLessThan(scene.steps[i + 1]?.start ?? scene.duration);
    });
  });

  it("drives smooth paths that leave the picture", async () => {
    const { default: scene } = await LIVE_TICKETS[id]();
    const stopped = new Set(scene.steps.filter((s) => s.mark === "stop").flatMap((s) => s.actors));
    for (const actor of scene.actors) {
      for (const path of [actor.path, actor.forbidden ?? []]) {
        let d = 0;
        for (const s of path.slice(0, -1)) {
          d += segmentLength(s);
          const [a, b] = [poseAt(path, d - 0.01), poseAt(path, d + 0.01)];
          expect(Math.hypot(a.x - b.x, a.y - b.y)).toBeLessThan(0.1);
          expect(Math.abs(Math.sin(((a.heading - b.heading) / 2) * RAD))).toBeLessThan(0.01);
        }
      }
      expect(distanceAt(actor.keys, scene.duration)).toBeLessThan(pathLength(actor.path) + 300);
      const end = corners(actor, scene.duration);
      const stands = distanceAt(actor.keys, scene.duration) === distanceAt(actor.keys, 1.5);
      // whoever may not overtake either stands still too or drives on behind the others
      const drivesOn = !!actor.forbidden && !stands;
      // ... they may come to a stop at a red light, whole in the picture
      const stopsLater =
        (drivesOn || isTraffic(actor)) &&
        distanceAt(actor.keys, scene.duration) === distanceAt(actor.keys, scene.duration - 1);
      if (stopsLater && inside(end)) continue;
      if (stopped.has(isTraffic(actor) ? actor.id : (actor.partOf ?? actor.id)) && !drivesOn) {
        // whoever may not go stands still, and is there to be seen
        expect(stands).toBe(true);
        expect(outside(end)).toBe(false);
        continue;
      }
      expect(outside(end) || (onFoot(actor) && inside(end))).toBe(true);
    }
  });

  it("changes lanes gently", async () => {
    const { default: scene } = await LIVE_TICKETS[id]();
    if (!scene.steps.some((s) => s.mark)) return;
    for (const actor of scene.actors) {
      for (const path of [actor.path, actor.forbidden ?? []]) {
        path.slice(1).forEach((b, i) => {
          const a = path[i];
          if (a.type !== "arc" || b.type !== "arc") return;
          const [first, second] = [a.to - a.from, b.to - b.from];
          // an arc and the same arc back: an S into the next lane, not a turn
          if (Math.abs(first + second) < 0.01) expect(Math.abs(first), actor.id).toBeLessThan(33);
        });
      }
    }
  });

  it("stands still where it changes between reverse and forwards", async () => {
    const { default: scene } = await LIVE_TICKETS[id]();
    for (const { path, keys } of scene.actors) {
      let d = 0;
      path.slice(1).forEach((s, i) => {
        d += segmentLength(path[i]);
        if (s.back !== path[i].back) expect(keys.some((k) => Math.abs(k.d - d) < 0.1 && k.v === 0)).toBe(true);
      });
    }
  });

  it("never spins a vehicle on the spot", async () => {
    const { default: scene } = await LIVE_TICKETS[id]();
    for (const actor of scene.actors) {
      // the player's 20 positions a second; the browser turns straight from one heading to the next
      let last = poseAt(actor.path, distanceAt(actor.keys, 0)).heading;
      for (let t = 0.05; t <= scene.duration; t += 0.05) {
        const { heading } = poseAt(actor.path, distanceAt(actor.keys, t));
        expect(Math.abs(heading - last), `${actor.id} at ${t.toFixed(2)} s`).toBeLessThan(45);
        last = heading;
      }
    }
  });

  it("never lets two vehicles touch", async () => {
    const { default: scene } = await LIVE_TICKETS[id]();
    for (let t = 0; t <= scene.duration; t += 0.05) {
      scene.actors.forEach((a, i) =>
        scene.actors.slice(i + 1).forEach((b) => {
          if (isPartOf(a, b) || isPartOf(b, a) || isDouble(a, b) || isDouble(b, a) || areCopies(a, b)) return;
          const [p, q] = [corners(a, t), corners(b, t)];
          if (outside(p) || outside(q)) return;
          expect(gap(p, q), `${a.id} / ${b.id} at ${t.toFixed(2)} s`).toBeGreaterThan(5);
        }),
      );
    }
  });
});
