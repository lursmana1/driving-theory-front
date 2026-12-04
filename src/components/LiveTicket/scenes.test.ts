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
      let d = 0;
      for (const s of actor.path.slice(0, -1)) {
        d += segmentLength(s);
        const [a, b] = [poseAt(actor.path, d - 0.01), poseAt(actor.path, d + 0.01)];
        expect(Math.hypot(a.x - b.x, a.y - b.y)).toBeLessThan(0.1);
        expect(Math.abs(Math.sin(((a.heading - b.heading) / 2) * RAD))).toBeLessThan(0.01);
      }
      expect(distanceAt(actor.keys, scene.duration)).toBeLessThan(pathLength(actor.path) + 300);
      const end = corners(actor, scene.duration);
      if (stopped.has(actor.partOf ?? actor.id)) {
        // whoever may not go stands still, and is there to be seen
        expect(distanceAt(actor.keys, scene.duration)).toBe(distanceAt(actor.keys, 1.5));
        expect(outside(end)).toBe(false);
        continue;
      }
      expect(outside(end) || (onFoot(actor) && inside(end))).toBe(true);
    }
  });

  it("never lets two vehicles touch", async () => {
    const { default: scene } = await LIVE_TICKETS[id]();
    for (let t = 0; t <= scene.duration; t += 0.05) {
      scene.actors.forEach((a, i) =>
        scene.actors.slice(i + 1).forEach((b) => {
          if (a.partOf === b.id || b.partOf === a.id || isDouble(a, b) || isDouble(b, a) || areCopies(a, b)) return;
          const [p, q] = [corners(a, t), corners(b, t)];
          if (outside(p) || outside(q)) return;
          expect(gap(p, q), `${a.id} / ${b.id} at ${t.toFixed(2)} s`).toBeGreaterThan(5);
        }),
      );
    }
  });
});
