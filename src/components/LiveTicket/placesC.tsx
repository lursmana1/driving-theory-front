import type { ReactNode } from "react";
import { ART } from "./art";
import { RED_TANKER, SpeedTag } from "./lorries";
import { type Segment, WIDTH } from "./motion";
import type { LiveScene } from "./types";

/** Signs, road parts and helpers of "may you drive there" tickets, first half. */
type At = { x: number; y: number };

const SIGN_BLUE = "#1f5fc0";
const SIGN_GREEN = "#12855a";

/** Draws a way the template can't describe (a U-turn) in red for the vehicle that must not take it. */
export function withRedRoute(scene: LiveScene, id: string, forbidden: readonly Segment[]): LiveScene {
  return { ...scene, actors: scene.actors.map((a) => (a.id === id ? { ...a, forbidden } : a)) };
}

/** Straight on from `x` to `turnAt`, left round into the lane `2 * r` px higher, and `back` px the other way. */
export function uTurn({ x, y, turnAt, r, back }: At & { turnAt: number; r: number; back: number }): Segment[] {
  return [
    { type: "line", from: [x, y], to: [turnAt, y] },
    { type: "arc", center: [turnAt, y - r], r, from: 90, to: -90 },
    { type: "line", from: [turnAt, y - 2 * r], to: [turnAt - back, y - 2 * r] },
  ];
}

/** The other carriageway, the concrete barrier, and our hard shoulder with a guardrail; `top`, `bottom`: edges of our lanes. */
export function Motorway({ top, bottom, shoulder = 34 }: { top: number; bottom: number; shoulder?: number }) {
  return (
    <>
      <rect y={-10} width={WIDTH} height={top - 34} fill={ART.road} />
      <path d={`M0 ${top - 52}H${WIDTH}`} stroke={ART.marking} strokeWidth={4} />
      <path d={`M6 ${(top - 44) / 2 - 8}H${WIDTH}`} stroke={ART.marking} strokeWidth={4} strokeDasharray="30 22" />
      <rect y={top - 44} width={WIDTH} height={24} fill={ART.grass} />
      <rect y={top - 20} width={WIDTH} height={14} fill={ART.kerb} />
      <path d={`M0 ${top - 8}H${WIDTH}`} stroke={ART.roof} strokeWidth={4} />
      <rect y={bottom - 1} width={WIDTH} height={shoulder + 1} fill={ART.road} />
      <path d={`M0 ${bottom + shoulder + 5}H${WIDTH}`} stroke={ART.kerb} strokeWidth={6} />
    </>
  );
}

/** Sign 5.1, start of a motorway. */
export function MotorwaySign({ x, y }: At) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-30} y={-38} width={60} height={76} rx={5} fill={SIGN_GREEN} stroke={ART.white} strokeWidth={3} />
      <g stroke={ART.white} strokeWidth={6}>
        <path d="M-5 -28L-17 29M5 -28L17 29" />
        <path d="M-24 -8H24" strokeWidth={7} />
        <path d="M0 -26V28" stroke={SIGN_GREEN} strokeWidth={5} />
      </g>
    </g>
  );
}

/** Sign 3.22: no overtaking by lorries. */
export function NoLorryOvertakingSign({ x, y }: At) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={42} fill={ART.white} stroke={ART.signRed} strokeWidth={10} />
      <path d="M-32 -11H-12V7H-32ZM-10 -5H-4L0 1V7H-10Z" fill={ART.signRed} />
      <path d="M-30 9h7v5h-7ZM-9 9h7v5h-7Z" fill={ART.signRed} />
      <path d="M5 11V1L11 -8H23L29 1V11H24V7H10V11Z" fill={ART.ink} />
    </g>
  );
}

/** Sign 4.2.2: pass the obstacle on the left. */
export function PassLeftSign({ x, y }: At) {
  return (
    <g transform={`translate(${x} ${y})`} fill="none" stroke={ART.white}>
      <circle r={26} fill={SIGN_BLUE} strokeWidth={3} />
      <path d="M14 -14L-11 11M-13 -4V13H4" strokeWidth={6} />
    </g>
  );
}

/** Sign 5.25 with the name in two alphabets. */
export function TownSign({ x, y, names }: At & { names: readonly [string, string] }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-86} y={-34} width={172} height={68} rx={4} fill={SIGN_BLUE} stroke={ART.white} strokeWidth={3} />
      <g fill={ART.white} fontSize={25} fontWeight={700} textAnchor="middle">
        <text y={-5}>{names[0]}</text>
        <text y={23}>{names[1]}</text>
      </g>
    </g>
  );
}

/** The road we meet: buses to the left, everyone else to the right. */
export function BusAgainstTrafficSign({ x, y }: At) {
  return (
    <g transform={`translate(${x} ${y})`} fill="none" stroke={ART.white} strokeWidth={5}>
      <rect x={-46} y={-38} width={92} height={76} rx={5} fill={SIGN_BLUE} strokeWidth={3} />
      <path d="M-46 0H46" strokeWidth={3} />
      <path d="M4 -19H-34M-25 -27L-35 -19L-25 -11M-36 19H34M25 11L35 19L25 27" />
      <path d="M11 -28H36V-13H11Z" fill={ART.white} strokeWidth={2} />
      <path d="M14 -25H33V-20H14Z" fill={SIGN_BLUE} stroke="none" />
      <path d="M17 -10h.1M30 -10h.1" strokeLinecap="round" strokeWidth={7} />
    </g>
  );
}

/** Safety island on the line between the two directions, seen from above. */
export function Island({ x, y, length }: At & { length: number }) {
  const half = length / 2;
  return (
    <path
      transform={`translate(${x} ${y})`}
      d={`M${-half} 0L${12 - half} -12H${half - 12}L${half} 0L${half - 12} 12H${12 - half}Z`}
      fill="#b5624f"
      stroke={ART.kerb}
      strokeWidth={5}
      strokeLinejoin="round"
    />
  );
}

/** Road roller, facing right; stands on the road as an obstacle. */
export function Roller({ x, y }: At) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-46} y={-18} width={100} height={46} rx={6} fill={ART.shadow} />
      <rect x={-50} y={-24} width={22} height={48} rx={5} fill={ART.ink} />
      <rect x={30} y={-24} width={22} height={48} rx={5} fill={ART.ink} />
      <rect x={-34} y={-18} width={68} height={36} rx={5} fill="#f0a020" />
      <rect x={-16} y={-14} width={30} height={28} rx={4} fill={ART.glass} />
      <circle cx={24} r={5} fill={ART.blinker} />
    </g>
  );
}

/** Concrete mixer with a red cab. */
export const RED_MIXER: { art: ReactNode; size: typeof RED_TANKER.size } = {
  art: (
    <>
      {RED_TANKER.art}
      <rect x={-104} y={-32} width={150} height={64} rx={5} fill="#3b4047" />
      <path d="M-84 -14Q-40 -38 6 -30L42 -18V18L6 30Q-40 38 -84 14Z" fill="#c3cad1" />
      <path d="M-84 -14Q-74 0 -84 14M-50 -27Q-36 0 -50 27M-12 -32Q4 0 -12 32" fill="none" stroke="#8b96a1" strokeWidth={5} />
      <rect x={-104} y={-10} width={24} height={20} rx={4} fill="#79838d" />
    </>
  ),
  size: RED_TANKER.size,
};

/** A row of trees along the road; `from`, `to`: px along the road. */
export function treeRow(y: number, from = 0, to = WIDTH): (readonly [number, number, number])[] {
  const count = Math.round((to - from) / 125);
  return Array.from({ length: count }, (_, i) => [
    Math.round(from + ((i + 0.5) * (to - from)) / count + ((i * 37) % 30) - 15),
    y + ((i * 23) % 18) - 9,
    25 + ((i * 17) % 10),
  ]);
}

/** A box lorry with a short text on its roof. */
export function tagged<T extends { art: ReactNode }>(model: T, text: string): T {
  return {
    ...model,
    art: (
      <>
        {model.art}
        <g transform="translate(-28 0)">
          <SpeedTag text={text} y={0} />
        </g>
      </>
    ),
  };
}

/** The red way ends at `x`. */
export function redUntil(scene: LiveScene, id: string, x: number): LiveScene {
  const path = scene.actors.find((a) => a.id === id)?.forbidden ?? [];
  const last = path[path.length - 1];
  if (last?.type !== "line") throw new Error(`No red way of ${id}`);
  return withRedRoute(scene, id, [...path.slice(0, -1), { ...last, to: [x, last.to[1]] }]);
}

/** Closed barrier across one half of the road, seen from above; the post stands at `x`, `y`. */
export function ClosedBarrier({ x, y, to }: At & { to: number }) {
  return (
    <>
      <path d={`M${x + 5} ${y}V${to}`} stroke={ART.shadow} strokeWidth={9} />
      <path d={`M${x} ${y}V${to}`} stroke={ART.white} strokeWidth={8} />
      <path d={`M${x} ${y}V${to}`} stroke={ART.signRed} strokeWidth={8} strokeDasharray="14 14" />
      <rect x={x - 12} y={y - 12} width={24} height={24} rx={3} fill={ART.ink} stroke={ART.kerb} strokeWidth={2} />
    </>
  );
}
