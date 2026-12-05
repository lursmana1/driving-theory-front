import type { ReactNode } from "react";
import { ART } from "./art";
import type { LiveActor } from "./types";

/** A pedestrian doesn't have to leave the picture: the route may end on the far pavement. */
export type Walker = LiveActor & { onFoot: true };

/** Person from above, in the size of the riders in art.tsx; facing right. */
function Person({ top, hair, legs }: { top: string; hair: string; legs: string }) {
  return (
    <>
      <ellipse cx={2} cy={5} rx={13} ry={17} fill={ART.shadow} />
      <rect x={-3} y={-11} width={17} height={8} rx={4} fill={legs} />
      <rect x={-14} y={3} width={17} height={8} rx={4} fill={legs} />
      <path d="M0 -13L-7 -15M0 13L8 14" stroke={top} strokeWidth={6} strokeLinecap="round" />
      <ellipse rx={8} ry={15} fill={top} stroke={ART.kerb} strokeWidth={2} />
      <circle cx={1} r={8} fill={hair} />
    </>
  );
}

type OfficerProps = {
  x: number;
  y: number;
  facing: "n" | "e" | "s" | "w";
  /** Right arm forward, arms out to the sides, arms down, the right arm up, or pointing to his right. */
  arms?: "forward" | "out" | "down" | "up" | "point";
  scale?: number;
};

const FACING = { e: 0, s: 90, w: 180, n: 270 } as const;
const UNIFORM = "#3f63ad";

function Baton({ from, to }: { from: readonly [number, number]; to: readonly [number, number] }) {
  const d = `M${from.join(" ")}L${to.join(" ")}`;
  return (
    <>
      <path d={d} stroke={ART.ink} strokeWidth={9} />
      <path d={d} stroke={ART.white} strokeWidth={6} strokeDasharray="6 5" />
    </>
  );
}

/** Traffic officer from above; the light fan on the road shows where he looks. */
export function Officer({ x, y, facing, arms = "forward", scale = 1.15 }: OfficerProps) {
  const hands = {
    forward: [[27, 12], [-3, -20]],
    out: [[0, 38], [0, -38]],
    down: [[2, 20], [2, -20]],
    up: [[10, 17], [-3, -20]],
    point: [[0, 38], [16, -4]],
  }[arms];
  return (
    <g transform={`translate(${x} ${y}) rotate(${FACING[facing]}) scale(${scale})`}>
      <path d="M0 0L62 -36A72 72 0 0 1 62 36Z" fill={ART.white} opacity={0.2} />
      <ellipse cx={3} cy={5} rx={16} ry={21} fill={ART.shadow} />
      {hands.map(([hx, hy], i) => (
        <g key={hy} strokeLinecap="round">
          <path d={`M0 ${i ? -13 : 13}L${hx} ${hy}`} stroke={ART.white} strokeWidth={12} />
          <path d={`M0 ${i ? -13 : 13}L${hx} ${hy}`} stroke={UNIFORM} strokeWidth={8} />
          <circle cx={hx} cy={hy} r={5} fill="#e3b48f" />
        </g>
      ))}
      <ellipse rx={11} ry={19} fill={UNIFORM} stroke={ART.white} strokeWidth={2} />
      {arms === "forward" && <Baton from={[31, 12]} to={[58, 12]} />}
      {(arms === "out" || arms === "point") && <Baton from={[0, 42]} to={[0, 69]} />}
      {arms === "down" && <Baton from={[4, 24]} to={[-10, 25]} />}
      <path d="M7 -9Q20 0 7 9Z" fill={ART.ink} stroke={ART.white} strokeWidth={1.5} />
      <circle r={11} fill="#1b2a47" stroke={ART.white} strokeWidth={2} />
      <circle r={4} fill={ART.signYellow} />
      {arms === "up" && (
        <g>
          <circle cx={12} cy={17} r={8} fill="#e3b48f" stroke={ART.white} strokeWidth={2} />
          <circle cx={12} cy={17} r={4} fill={ART.ink} />
        </g>
      )}
    </g>
  );
}

/** The round close-up of the photo: the officer with one arm up, which is hard to see from above. */
export function OfficerCloseUp({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={70} fill="#7fb3bf" stroke={ART.signYellow} strokeWidth={6} />
      <g transform="translate(0 16)">
        <path d="M-20 46V2Q-20 -12 -8 -12H8Q20 -12 20 2V46Q0 56 -20 46Z" fill="#1b2a47" />
        <path d="M17 -4L24 34" stroke="#1b2a47" strokeWidth={11} strokeLinecap="round" />
        <path d="M-17 -4L-27 -26L-24 -46" fill="none" stroke="#1b2a47" strokeWidth={11} strokeLinejoin="round" />
        <circle cx={-24} cy={-48} r={6} fill="#e3b48f" />
        <Baton from={[-24, -52]} to={[-24, -80]} />
        <circle cy={-24} r={12} fill="#e3b48f" />
        <path d="M-17 -32Q0 -50 17 -32L13 -26H-13Z" fill="#1b2a47" stroke={ART.white} strokeWidth={1.5} />
        <circle cy={-35} r={3} fill={ART.signYellow} />
      </g>
    </g>
  );
}

const VEST = "#ee7d32";
const VEST_STRIPE = "#f6e9b8";
const SHIRT = "#b9c2cb";
const SKIN = "#e3b48f";

/** Keeper of a level crossing from above, facing a driver who comes from the left; with a red flag, `up` or in an arm held `out`. */
export function Keeper({ x, y, arms, scale = 1.25 }: { x: number; y: number; arms: "up" | "out"; scale?: number }) {
  const hands = arms === "up" ? [[10, 17], [-3, -20]] : [[0, 40], [0, -40]];
  return (
    <g transform={`translate(${x} ${y}) rotate(180) scale(${scale})`}>
      <path d="M0 0L62 -36A72 72 0 0 1 62 36Z" fill={ART.white} opacity={0.2} />
      <ellipse cx={3} cy={5} rx={16} ry={21} fill={ART.shadow} />
      {hands.map(([hx, hy], i) => (
        <g key={hy} strokeLinecap="round">
          <path d={`M0 ${i ? -13 : 13}L${hx} ${hy}`} stroke={ART.ink} strokeWidth={11} />
          <path d={`M0 ${i ? -13 : 13}L${hx} ${hy}`} stroke={SHIRT} strokeWidth={8} />
          <circle cx={hx} cy={hy} r={5} fill={SKIN} />
        </g>
      ))}
      <ellipse rx={11} ry={19} fill={VEST} stroke={ART.white} strokeWidth={2} />
      <path d="M-5 -15V15M6 -14V14" stroke={VEST_STRIPE} strokeWidth={3} />
      <circle r={8.5} fill="#2b2119" stroke={ART.white} strokeWidth={1.5} />
      <g transform={`translate(${hands[0].join(" ")})`}>
        <path d={arms === "up" ? "M0 0L24 4" : "M-6 4H26"} stroke={ART.ink} strokeWidth={4} />
        <path d={arms === "up" ? "M8 1L36 -12V16Z" : "M4 5H26V24H4Z"} fill={ART.signRed} stroke={ART.white} strokeWidth={2} />
      </g>
    </g>
  );
}

/** The round close-up of the photo: the keeper with the red flag above his head, which is hard to see from above. */
export function KeeperCloseUp({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={70} fill="#7fb3bf" stroke={ART.signYellow} strokeWidth={6} />
      <g transform="translate(4 14)">
        <path d="M17 -4L25 34" stroke={SHIRT} strokeWidth={10} strokeLinecap="round" />
        <path d="M-17 -4L-25 -26L-22 -44" fill="none" stroke={SHIRT} strokeWidth={10} strokeLinejoin="round" />
        <path d="M-20 46V2Q-20 -12 -8 -12H8Q20 -12 20 2V46Q0 56 -20 46Z" fill={VEST} />
        <path d="M-20 20H20M-20 32H20" stroke={VEST_STRIPE} strokeWidth={4} />
        <path d="M-22 -40V-78" stroke={ART.ink} strokeWidth={3} />
        <path d="M-22 -78L-40 -58L-22 -54Z" fill={ART.signRed} stroke={ART.white} strokeWidth={1.5} />
        <circle cx={-22} cy={-46} r={6} fill={SKIN} />
        <circle cy={-24} r={12} fill={SKIN} />
        <path d="M-13 -24Q-14 -39 0 -39Q14 -39 13 -24Q8 -32 0 -32Q-8 -32 -13 -24Z" fill="#2b2119" />
      </g>
    </g>
  );
}

type PersonModel = { art: ReactNode; size: readonly [number, number] };

const person = (top: string, hair: string, legs: string): PersonModel => ({
  art: <Person top={top} hair={hair} legs={legs} />,
  size: [28, 34],
});

export const MAN_WHITE = person("#f2f4f6", "#4a3628", "#22272e");
export const MAN_DARK = person("#5f6f86", "#1b1613", "#22272e");
export const WOMAN_DARK = person("#3d4450", "#7a4d30", "#20252c");
export const WOMAN_ORANGE = person("#ee5a24", "#5a2f1d", "#8d7f86");
export const MAN_BLUE = person("#6fa8d6", "#4a3628", "#31567d");
