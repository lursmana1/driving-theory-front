import { ART, Tree } from "./art";
import type { LiveScene } from "./types";
import { HEIGHT, WIDTH } from "./motion";

/** Field roads and the vehicles of the country tickets; same size and view as in `art.tsx`. */
function Tractor({ body, rims }: { body: string; rims: string }) {
  return (
    <>
      <rect x={-50} y={-22} width={106} height={54} rx={10} fill={ART.shadow} />
      <path d="M-30 -20V20M38 -18V18" stroke={ART.ink} strokeWidth={6} />
      {[-32, 16].map((y) => (
        <g key={y}>
          <rect x={-54} y={y} width={52} height={16} rx={5} fill={ART.ink} />
          <rect x={-38} y={y + 5} width={20} height={6} fill={rims} />
        </g>
      ))}
      {[-26, 15].map((y) => (
        <g key={y}>
          <rect x={24} y={y} width={30} height={11} rx={4} fill={ART.ink} />
          <rect x={33} y={y + 4} width={12} height={3} fill={rims} />
        </g>
      ))}
      <rect x={-6} y={-12} width={60} height={24} rx={7} fill={body} />
      <path d="M16 -6H46M16 6H46" stroke={ART.shadow} strokeWidth={3} />
      <rect x={-40} y={-18} width={42} height={36} rx={6} fill={ART.glass} />
      <rect x={-36} y={-14} width={30} height={28} rx={5} fill={body} />
      <circle cx={12} cy={-15} r={3.5} fill={ART.ink} />
      <rect data-light="brake" x={-44} y={-14} width={5} height={8} rx={2} fill={ART.brake} />
    </>
  );
}

/** A horse in front of a light two-wheel cart. */
function HorseCart() {
  return (
    <>
      <rect x={-84} y={-24} width={88} height={60} rx={4} fill={ART.shadow} />
      <ellipse cx={46} cy={6} rx={36} ry={13} fill={ART.shadow} />
      <path d="M0 -14H54M0 14H54" stroke="#7a5a3a" strokeWidth={4} />
      {[-32, 24].map((y) => (
        <rect key={y} x={-56} y={y} width={30} height={8} rx={3} fill={ART.ink} />
      ))}
      <rect x={-86} y={-25} width={86} height={50} rx={3} fill="#c3c9cf" />
      <rect x={-79} y={-18} width={72} height={36} fill="#8f979f" />
      <ellipse cx={-14} rx={9} ry={15} fill="#5f6f86" />
      <circle cx={-11} r={8} fill="#1b1613" />
      <path d="M8 0H-2" stroke="#2e1d12" strokeWidth={5} strokeLinecap="round" />
      <ellipse cx={36} rx={30} ry={12} fill="#6b452b" />
      <path d="M58 -6L80 -5Q88 0 80 5L58 6Z" fill="#6b452b" />
      <path d="M44 0H72" stroke="#2e1d12" strokeWidth={5} strokeLinecap="round" />
      <path d="M-6 -10L62 -5M-6 10L62 5" stroke={ART.ink} strokeWidth={1.5} />
    </>
  );
}

export const YELLOW_TRACTOR = { art: <Tractor body="#f2c41d" rims="#f2c41d" />, size: [108, 64] } as const;
export const GREEN_TRACTOR = { art: <Tractor body="#2f8a3c" rims="#f2d21d" />, size: [108, 64] } as const;
export const HORSE_CART = { art: <HorseCart />, size: [172, 64] } as const;

type Box = readonly [from: number, to: number];

/**
 * Repaints a crossroad as a country one (its `surface`): `vertical` and `horizontal` are the edges of the roads, as the
 * crossroad puts them. Without `west` it is a T.
 */
export function FieldRoads({
  vertical: [l, r],
  horizontal: [t, b],
  west = false,
  paved = false,
  fields = [],
  trees = [],
}: {
  vertical: Box;
  horizontal: Box;
  west?: boolean;
  /** Only the road from the bottom to the top has asphalt. */
  paved?: boolean;
  fields?: readonly (readonly [x: number, y: number, w: number, h: number])[];
  trees?: readonly (readonly [x: number, y: number, r?: number])[];
}) {
  const dirt = paved ? "#9a6a4c" : "#a7a298";
  const edge = "#8f8a7f";
  const R = 34;
  const corners =
    `M${r} ${t - R}Q${r} ${t} ${r + R} ${t}H1016V${b}H${r + R}Q${r} ${b} ${r} ${b + R}` +
    (west ? `H${l}Q${l} ${b} ${l - R} ${b}H-10V${t}H${l - R}Q${l} ${t} ${l} ${t - R}Z` : `H${l}V${t - R}Z`);
  return (
    <>
      <rect width={WIDTH} height={HEIGHT} fill={ART.grass} />
      {fields.map(([x, y, w, h]) => (
        <rect key={`${x} ${y}`} x={x} y={y} width={w} height={h} fill="#d8b25c" />
      ))}
      {paved && <rect x={l - 14} y={-10} width={r - l + 28} height={562} fill="#a89c80" />}
      <path d={`M${l} -10V552M${r} -10V552`} stroke={paved ? "none" : edge} strokeWidth={8} />
      <path d={corners} fill={dirt} stroke={paved ? "none" : edge} strokeWidth={8} />
      <rect x={l} y={-10} width={r - l} height={562} fill={paved ? ART.road : dirt} />
      {!paved && (
        <path
          d={`M${l + 28} -10V552M${r - 28} -10V552M${r + 20} ${t + 26}H1016M${r + 20} ${b - 26}H1016`}
          stroke="#958f83"
          strokeWidth={9}
          fill="none"
        />
      )}
      {trees.map(([x, y, size]) => (
        <Tree key={`${x} ${y}`} x={x} y={y} r={size} />
      ))}
    </>
  );
}

/** The vehicle that goes first keeps one speed (px/s): a horse doesn't speed up like a car. */
export function atSpeed(scene: LiveScene, id: string, v: number): LiveScene {
  return {
    ...scene,
    actors: scene.actors.map((actor) => {
      if (actor.id !== id) return actor;
      const [from, to] = [actor.keys[0].d, actor.keys[actor.keys.length - 1].d];
      return { ...actor, keys: [{ t: 0, d: from, v }, { t: (to - from) / v, d: to, v }] };
    }),
  };
}
