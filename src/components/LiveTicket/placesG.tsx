import { ART } from "./art";
import { LaneSignal } from "./signals";

/** Signs and road parts of "which lane or road may you take" tickets. */
type At = { x: number; y: number };

const SIGN_BLUE = "#1f5fc0";

/** Two dashed lines side by side: the edge of a reversible lane. `d`: the middle line, straight down or to the right. */
export function DoubleDashes({ d, upright = false }: { d: string; upright?: boolean }) {
  const [dx, dy] = upright ? [5, 0] : [0, 5];
  return (
    <g fill="none" stroke={ART.marking} strokeWidth={4} strokeDasharray="30 18">
      <path transform={`translate(${-dx} ${-dy})`} d={d} />
      <path transform={`translate(${dx} ${dy})`} d={d} />
    </g>
  );
}

/** Beam over a road that goes up the picture, with the signal over one lane. */
export function Gantry({ y, from, to, x, lit }: At & { from: number; to: number; lit?: readonly "down"[] }) {
  return (
    <>
      <path d={`M${from} ${y}H${to}`} stroke={ART.kerb} strokeWidth={6} />
      <LaneSignal x={x} y={y} scale={0.7} lit={lit} plain />
    </>
  );
}

/** Sign 5.5, one-way road. */
export function OneWaySign({ x, y }: At) {
  return (
    <g transform={`translate(${x} ${y})`} fill="none" stroke={ART.white}>
      <rect x={-29} y={-29} width={58} height={58} rx={4} fill={SIGN_BLUE} strokeWidth={3} />
      <path d="M0 23V-12" strokeWidth={10} />
      <path d="M-14 -6L0 -24L14 -6Z" fill={ART.white} stroke="none" />
    </g>
  );
}

/** Sign 5.10: the road we meet is reversible. */
export function ReversibleRoadSign({ x, y }: At) {
  return (
    <g transform={`translate(${x} ${y})`} fill="none" stroke={ART.white}>
      <rect x={-34} y={-24} width={68} height={48} rx={4} fill={SIGN_BLUE} strokeWidth={3} />
      <path d="M-24 0H24M-15 -9L-25 0L-15 9M15 -9L25 0L15 9" strokeWidth={5} />
    </g>
  );
}

/** The road we meet: two lanes to the left, and a bus lane to the right. */
export function BusLaneRoadSign({ x, y }: At) {
  return (
    <g transform={`translate(${x} ${y})`} fill="none" stroke={ART.white} strokeWidth={5}>
      <rect x={-56} y={-54} width={112} height={108} rx={5} fill={SIGN_BLUE} strokeWidth={3} />
      <path d="M-46 -18H46M-46 18H46" strokeWidth={3} />
      <path d="M44 -36H-42M-32 -45L-43 -36L-32 -27M44 0H-42M-32 -9L-43 0L-32 9M0 36H42M32 27L43 36L32 45" />
      <path d="M-44 26H-10V43H-44Z" fill={ART.white} strokeWidth={2} />
      <path d="M-40 30H-14V36H-40Z" fill={SIGN_BLUE} stroke="none" />
      <path d="M-36 46h.1M-18 46h.1" strokeLinecap="round" strokeWidth={7} />
    </g>
  );
}

/** A small lorry that looks to the left (no entry) or to the right (route plate). */
const LORRY_ICON = "M-25 -13H8V7H-25ZM11 -8H19L26 -1V7H11Z";

/** Sign 3.1 with the plate "lorries". */
export function NoEntryForLorriesSign({ x, y }: At) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={37} fill={ART.signRed} stroke={ART.white} strokeWidth={3} />
      <rect x={-25} y={-7} width={50} height={14} fill={ART.white} />
      <rect x={-37} y={43} width={74} height={34} rx={4} fill={ART.white} stroke={ART.ink} strokeWidth={2} />
      <g transform="translate(0 61) scale(-1 1)" fill={ART.ink}>
        <path d={LORRY_ICON} />
        <circle cx={-15} cy={9} r={5} />
        <circle cx={17} cy={9} r={5} />
      </g>
    </g>
  );
}

/** Plate 7.15.3: the way recommended to lorries, to the left. */
export function LorryRoutePlate({ x, y }: At) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-64} y={-21} width={128} height={42} rx={4} fill={SIGN_BLUE} stroke={ART.white} strokeWidth={3} />
      <path d="M-12 0H-50M-40 -10L-52 0L-40 10" fill="none" stroke={ART.white} strokeWidth={6} />
      <g transform="translate(28 0)" fill={ART.white}>
        <path d={LORRY_ICON} />
        <circle cx={-15} cy={9} r={5} />
        <circle cx={17} cy={9} r={5} />
      </g>
    </g>
  );
}

/** Sign 4.2.3: pass the obstacle on either side. */
export function PassEitherSideSign({ x, y }: At) {
  return (
    <g transform={`translate(${x} ${y})`} fill="none" stroke={ART.white}>
      <circle r={27} fill={SIGN_BLUE} strokeWidth={3} />
      <path d="M-3 -11L-17 5M3 -11L17 5M-18 -6V7H-6M18 -6V7H6" strokeWidth={5} />
    </g>
  );
}
