/*
 * Builders for the yard plans' repeated shapes (figure 8 outline, ring islands, tree rows), so each plan in
 * `src/data/yardExam/yardMaps.ts` lists only measured numbers. Angles are degrees on screen: 0 = right, 90 = down.
 */

/** A point in plan units. */
export type PlanPoint = { x: number; y: number };

/** A row of trees. */
export type PlanTree = { x: number; y: number; r: number };

const STEP_DEGREES = 3;

/** True when `deg` lies between `from` and `to`, all read in −180…180; `from` > `to` wraps through 180. */
function isAngleBetween(deg: number, from: number, to: number): boolean {
  const normal = ((((deg + 180) % 360) + 360) % 360) - 180;
  return from <= to
    ? normal >= from && normal <= to
    : normal >= from || normal <= to;
}

/**
 * Outer line of a figure 8: both circles' outlines without the parts inside the other circle, and with a gap
 * (the way in) on one of them. Drawn as short straight steps, which read as a smooth curve at plan size.
 */
export function figureEightPath(
  a: PlanPoint,
  b: PlanPoint,
  r: number,
  gap: { on: "a" | "b"; from: number; to: number },
): string {
  const rings = [
    { centre: a, other: b, hasGap: gap.on === "a" },
    { centre: b, other: a, hasGap: gap.on === "b" },
  ];
  return rings
    .map(({ centre, other, hasGap }) => {
      let d = "";
      let isDrawing = false;
      for (let deg = 0; deg <= 360; deg += STEP_DEGREES) {
        const rad = (deg * Math.PI) / 180;
        const x = centre.x + r * Math.cos(rad);
        const y = centre.y + r * Math.sin(rad);
        const isHidden =
          Math.hypot(x - other.x, y - other.y) < r ||
          (hasGap && isAngleBetween(deg, gap.from, gap.to));
        if (isHidden) {
          isDrawing = false;
          continue;
        }
        d += `${isDrawing ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`;
        isDrawing = true;
      }
      return d;
    })
    .join("");
}

/** A full circle as a path (ring islands). */
export function circlePath({ x, y }: PlanPoint, r: number): string {
  return `M${x - r} ${y}a${r} ${r} 0 1 0 ${r * 2} 0a${r} ${r} 0 1 0 ${-r * 2} 0`;
}

/** A straight row of equal trees along x or y, every `step` units from `from` to `to`. */
export function treeRow(
  axis: "x" | "y",
  fixed: number,
  from: number,
  to: number,
  step: number,
  r: number,
): PlanTree[] {
  const count = Math.floor((to - from) / step) + 1;
  return Array.from({ length: count }, (_, i) => {
    const along = from + i * step;
    return axis === "y" ? { x: fixed, y: along, r } : { x: along, y: fixed, r };
  });
}
