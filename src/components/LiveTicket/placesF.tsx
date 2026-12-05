import { ART, Car } from "./art";

/** Cars, signs and paving of the tickets about directions at a junction. */

export const BEIGE_CAR = { art: <Car body="#b79f92" roof="#a38b7e" />, size: [124, 52] } as const;
export const BROWN_CAR = { art: <Car body="#7c6454" roof="#6a5446" />, size: [124, 52] } as const;

/** Sign 3.1 "no entry". */
export function NoEntrySign({ x, y, r = 24 }: { x: number; y: number; r?: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r} fill={ART.signRed} stroke={ART.white} strokeWidth={3} />
      <path d={`M${-r * 0.62} 0H${r * 0.62}`} stroke={ART.white} strokeWidth={r * 0.36} />
    </g>
  );
}

/** Sign 5.13.2, the road we meet: everyone to the left, only buses to the right. */
export function BusLaneRightSign({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`} fill="none" stroke={ART.white} strokeWidth={5}>
      <rect x={-46} y={-38} width={92} height={76} rx={5} fill="#1f5fc0" strokeWidth={3} />
      <path d="M-46 0H46" strokeWidth={3} />
      <path d="M36 -19H-34M-25 -27L-35 -19L-25 -11M-4 19H34M25 11L35 19L25 27" />
      <path d="M-37 9H-12V24H-37Z" fill={ART.white} strokeWidth={2} />
      <path d="M-34 12H-15V17H-34Z" fill="#1f5fc0" stroke="none" />
      <path d="M-31 27h.1M-18 27h.1" strokeLinecap="round" strokeWidth={7} />
    </g>
  );
}

/** Cobbled road with rows of light stones between the lanes. */
export function Cobbles({ x, y, width, height, rows }: Record<"x" | "y" | "width" | "height", number> & { rows: readonly number[] }) {
  return (
    <g fill="none">
      <rect x={x} y={y} width={width} height={height} fill="#5a6373" />
      {Array.from({ length: Math.floor(height / 14) }, (_, i) => (
        <path
          key={i}
          d={`M${x + (i % 2) * 9} ${y + 7 + i * 14}H${x + width}`}
          stroke="#4b5463"
          strokeWidth={10}
          strokeDasharray="14 4"
        />
      ))}
      <path d={rows.map((row) => `M${row} ${y}V${y + height}`).join("")} stroke="#8d949e" strokeWidth={4} />
    </g>
  );
}
