import { ART } from "./art";
import { WIDTH } from "./motion";

/** Places beside a straight road: yards, car parks, slip roads, their signs. Fixed colours like in `art.tsx`. */
type At = { x: number; y: number };

const BLUE = "#1f5fc0";

/** Way out of a yard: opens the lower kerb at `y`; `depth` px down to the yard. */
export function Driveway({ x, y, width, depth, fill = ART.road }: At & { width: number; depth: number; fill?: string }) {
  const r = x + width;
  const sides = `M${x - 24} ${y}Q${x} ${y} ${x} ${y + 24}V${y + depth}M${r} ${y + depth}V${y + 24}Q${r} ${y} ${r + 24} ${y}`;
  return (
    <>
      <path
        d={`M${x - 24} ${y}Q${x} ${y} ${x} ${y + 24}V${y + depth + 6}H${r}V${y + 24}Q${r} ${y} ${r + 24} ${y}V${y - 5}H${x - 24}Z`}
        fill={fill}
      />
      <path d={sides} fill="none" stroke={ART.kerb} strokeWidth={6} />
    </>
  );
}

/** Lines between parking places, `count` places side by side. */
export function ParkingBays({ x, y, count, length = 88 }: At & { count: number; length?: number }) {
  return (
    <path
      d={Array.from({ length: count + 1 }, (_, i) => `M${x + i * 66} ${y}v${length}`).join("")}
      stroke={ART.marking}
      strokeWidth={4}
    />
  );
}

/** The other half of a divided road and the green strip with a wall, at the top; `y` = where our half starts. */
export function DividedRoadTop({ y }: { y: number }) {
  return (
    <>
      <rect y={-10} width={WIDTH} height={y - 40} fill={ART.road} />
      <path d={`M0 ${y - 58}H${WIDTH}`} stroke={ART.marking} strokeWidth={4} />
      <rect y={y - 50} width={WIDTH} height={32} fill={ART.grass} />
      <rect y={y - 18} width={WIDTH} height={16} fill={ART.kerb} />
      <path d={`M0 ${y - 4}H${WIDTH}`} stroke={ART.pavement} strokeWidth={5} />
    </>
  );
}

/**
 * A slip road that comes from the lower left and becomes the lowest lane (top edge `y`). Same S as a vehicle's shift
 * `[70, 340, middle of the lane]` that starts `drop` px lower.
 */
export function SlipRoad({ y, lane, drop, wedge }: { y: number; lane: number; drop: number; wedge: string }) {
  const middle = y + lane / 2;
  const line = `M-20 ${middle + drop}H70C170 ${middle + drop} 240 ${middle} 340 ${middle}H360`;
  return (
    <>
      <rect x={-10} y={y + 3} width={350} height={lane + 30} fill={wedge} />
      <path d={line} fill="none" stroke={ART.kerb} strokeWidth={lane + 8} />
      <path d={`${line}H368`} fill="none" stroke={ART.road} strokeWidth={lane} />
      <path d={`M-10 ${y - 3}H300V${y + 12}Z`} fill={ART.road} />
      <path d={`M-10 ${y + 4}L250 ${y + 12}`} stroke={ART.kerb} strokeWidth={6} />
      <path d={`M232 ${y + 12}L380 ${y}H232Z`} fill={ART.road} />
      <path d={`M232 ${y + 12}L380 ${y}`} stroke={ART.marking} strokeWidth={4} />
      <path d={`M252 ${y}v10M276 ${y}v8M300 ${y}v6`} stroke={ART.marking} strokeWidth={5} />
    </>
  );
}

export function FuelStation({ x, y }: At) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={8} y={10} width={230} height={96} rx={8} fill={ART.shadow} />
      <rect width={230} height={96} rx={8} fill="#c9552f" />
      <rect x={9} y={9} width={212} height={78} rx={4} fill="#f2f4f6" />
      <path
        transform="translate(98 28) scale(1.7)"
        d="M0 24V3Q0 0 3 0H11Q14 0 14 3V24ZM14 10H17V19Q17 21 19 21Q21 21 21 19V8L17 4"
        fill="none"
        stroke="#c9552f"
        strokeWidth={2.5}
      />
    </g>
  );
}

/** Sign 5.33 "living street" with the plate "to the right". */
export function LivingStreetSign({ x, y }: At) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-27} y={-36} width={54} height={72} rx={4} fill={BLUE} stroke={ART.white} strokeWidth={3} />
      <path d="M-19 -14V-19L-15 -26H-4L0 -19V-14Z" fill={ART.white} />
      <path d="M8 -14V-29H20V-14Z" fill="none" stroke={ART.white} strokeWidth={3} />
      <circle cx={-9} cy={-4} r={4} fill={ART.white} />
      <path d="M-9 1V14M-9 14L-15 28M-9 14L-3 28M-16 8L-2 8" stroke={ART.white} strokeWidth={4} />
      <circle cx={12} cy={8} r={3} fill={ART.white} />
      <path d="M12 12V19L7 27M12 19L17 27M6 15H18" fill="none" stroke={ART.white} strokeWidth={3} />
      <RightPlate y={51} />
    </g>
  );
}

function RightPlate({ y }: { y: number }) {
  return (
    <g transform={`translate(0 ${y})`}>
      <rect x={-29} y={-11} width={58} height={22} rx={2} fill={ART.white} stroke={ART.ink} strokeWidth={2} />
      <path d="M-20 0H17M9 -6L18 0L9 6" fill="none" stroke={ART.ink} strokeWidth={4} />
    </g>
  );
}

/** Sign 1.5 "crossing with a tram line" with the plate "to the right". */
export function TramWarningSign({ x, y }: At) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M0 -34L38 30H-38Z" fill={ART.white} stroke={ART.signRed} strokeWidth={8} strokeLinejoin="round" />
      <path d="M-15 1H15V19H-15ZM-6 1L0 -8L6 1M-18 24H18" fill="none" stroke={ART.ink} strokeWidth={3} />
      <path d="M-11 6H11V12H-11Z" fill={ART.ink} />
      <RightPlate y={50} />
    </g>
  );
}

export function MotorwaySign({ x, y }: At) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-27} y={-34} width={54} height={68} rx={4} fill="#178a4c" stroke={ART.white} strokeWidth={3} />
      <path d="M-5 -26L-18 26M5 -26L18 26M0 -26V26" stroke={ART.white} strokeWidth={6} />
      <path d="M-23 -7H23" stroke="#178a4c" strokeWidth={12} />
      <path d="M-22 -7H22M-19 -12V-1M19 -12V-1" stroke={ART.white} strokeWidth={5} />
    </g>
  );
}

/** Sign 5.5 "one-way road", as the driver sees it. */
export function OneWaySign({ x, y }: At) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-22} y={-22} width={44} height={44} rx={3} fill={BLUE} stroke={ART.white} strokeWidth={3} />
      <path d="M0 15V-8M-9 -2L0 -13L9 -2" fill="none" stroke={ART.white} strokeWidth={6} />
    </g>
  );
}

/** Red cycle path over the road, between `top` and `bottom`, with its white squares. */
export function CycleCrossing({ x, top, bottom }: { x: number; top: number; bottom: number }) {
  return (
    <>
      <rect x={x - 52} y={top} width={104} height={bottom - top} fill={ART.road} />
      <rect x={x - 28} y={-10} width={56} height={562} fill="#a8443f" />
      <path
        d={`M${x - 37} ${top + 8}V${bottom}M${x + 37} ${top + 8}V${bottom}`}
        stroke={ART.marking}
        strokeWidth={12}
        strokeDasharray="16 14"
      />
    </>
  );
}

/** Plastic posts between two lanes. */
export function Posts({ at }: { at: readonly (readonly [number, number])[] }) {
  return at.map(([x, y]) => (
    <g key={`${x} ${y}`}>
      <circle cx={x + 2} cy={y + 3} r={6} fill={ART.shadow} />
      <circle cx={x} cy={y} r={6} fill="#ee5a24" />
      <circle cx={x} cy={y} r={2.5} fill={ART.white} />
    </g>
  ));
}
