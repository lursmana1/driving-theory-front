import { ART } from "./art";
import { HEIGHT } from "./motion";

/** What crosses a straight road: railway, crosswalk, side roads, and the signs of a level crossing. */
type At = { x: number; y: number };

const GAUGE = 32;
const RAIL = "#c3cad1";

/** Railway across the whole picture, one track for each `x`; plates between the edges of the road. */
export function LevelCrossing({ tracks, top, bottom }: { tracks: readonly number[]; top: number; bottom: number }) {
  const [left, right] = [tracks[0] - 36, tracks[tracks.length - 1] + 36];
  const lines = (from: number, to: number) =>
    tracks.map((x) => `M${x - GAUGE / 2} ${from}V${to}M${x + GAUGE / 2} ${from}V${to}`).join("");
  return (
    <>
      <rect x={left - 8} y={-10} width={right - left + 16} height={HEIGHT + 20} fill="#7a6c5d" />
      <path
        d={tracks.map((x) => `M${x} -10V${HEIGHT + 10}`).join("")}
        stroke="#4a3a2e"
        strokeWidth={56}
        strokeDasharray="8 12"
      />
      <path d={lines(-10, HEIGHT + 10)} stroke={RAIL} strokeWidth={4} />
      <rect x={left} y={top - 8} width={right - left} height={bottom - top + 16} fill="#87898a" />
      <path
        d={[left + 10, right - 10, ...tracks].map((x) => `M${x} ${top - 8}V${bottom + 8}`).join("")}
        stroke="#6c6f71"
        strokeWidth={3}
      />
      <path d={lines(top - 8, bottom + 8)} stroke="#4c5055" strokeWidth={9} />
      <path d={lines(top - 8, bottom + 8)} stroke={RAIL} strokeWidth={4} />
    </>
  );
}

/** The crosses in front of a railway with several tracks; `lamps` above them, `lit`: the one that is red. */
export function RailCross({ x, y, lamps = false, lit }: At & { lamps?: boolean; lit?: "left" | "right" }) {
  const crosses = "M-30 -20L30 6M30 -20L-30 6M-30 24L0 11L30 24";
  return (
    <g transform={`translate(${x} ${y})`} fill="none">
      {lamps && (
        <g stroke={ART.kerb} strokeWidth={2}>
          {lit && <circle cx={lit === "left" ? -18 : 18} cy={-38} r={19} fill={ART.brake} stroke="none" opacity={0.4} />}
          <circle cx={-18} cy={-38} r={11} fill={lit === "left" ? ART.brake : ART.ink} />
          <circle cx={18} cy={-38} r={11} fill={lit === "right" ? ART.brake : ART.ink} />
        </g>
      )}
      <path d={crosses} stroke={ART.signRed} strokeWidth={14} />
      <path d={crosses} stroke={ART.white} strokeWidth={7} />
    </g>
  );
}

/** Sign 1.2 (no barrier) or 1.1 (`barrier`), with the plate whose `stripes` count down to the railway: 3, 2, 1. */
export function RailwaySign({ x, y, stripes, barrier = false }: At & { stripes: number; barrier?: boolean }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M0 -78L44 -4H-44Z" fill={ART.white} stroke={ART.signRed} strokeWidth={9} strokeLinejoin="round" />
      {barrier ? (
        <path
          d="M-18 -30V-10M-9 -34V-10M0 -34V-10M9 -34V-10M18 -30V-10M-22 -26H22M-22 -16H22"
          stroke={ART.ink}
          strokeWidth={4}
        />
      ) : (
        <g fill={ART.ink}>
          <path d="M-20 -27H4V-38H20V-13H-20ZM-17 -27V-36H-10V-27Z" />
          {[-14, -3, 12].map((cx) => (
            <circle key={cx} cx={cx} cy={-12} r={4.5} />
          ))}
          <circle cx={-10} cy={-43} r={4} />
        </g>
      )}
      <CountdownPlate x={0} y={37} stripes={stripes} />
    </g>
  );
}

export function CountdownPlate({ x, y, stripes }: At & { stripes: number }) {
  const first = 8 - (stripes - 1) * 8;
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-19} y={-31} width={38} height={62} rx={2} fill={ART.white} stroke={ART.ink} strokeWidth={2} />
      <path
        d={Array.from({ length: stripes }, (_, i) => `M-17 ${first + i * 16}l34 -16`).join("")}
        stroke={ART.signRed}
        strokeWidth={9}
      />
    </g>
  );
}

/** Open barrier from above: the bar points up and a little away from the road (`up`: above it in the picture). */
export function OpenBarrier({ x, y, up = false }: At & { up?: boolean }) {
  return (
    <g transform={`translate(${x} ${y})${up ? " scale(1 -1)" : ""}`}>
      <path d="M0 0L14 62" stroke={ART.shadow} strokeWidth={10} transform="translate(5 5)" />
      <path d="M0 0L14 62" stroke={ART.white} strokeWidth={9} />
      <path d="M0 0L14 62" stroke={ART.signRed} strokeWidth={9} strokeDasharray="11 11" />
      <rect x={-12} y={-12} width={24} height={24} rx={3} fill={ART.ink} stroke={ART.kerb} strokeWidth={2} />
    </g>
  );
}

/** Roof of the crossing keeper's house. */
export function KeeperHouse({ x, y, roof = "#9c4a3c", edge = "#77372c" }: At & { roof?: string; edge?: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={8} y={10} width={112} height={84} fill={ART.shadow} />
      <rect width={112} height={84} fill={roof} stroke={ART.white} strokeWidth={4} />
      <path d="M2 2L38 42L2 82M110 2L74 42L110 82M38 42H74" fill="none" stroke={edge} strokeWidth={4} />
    </g>
  );
}

/** White bars across the road; `x` = the middle. */
export function Crosswalk({ x, top, bottom, width = 66 }: { x: number; top: number; bottom: number; width?: number }) {
  return (
    <path
      d={`M${x} ${top + 12}V${bottom - 6}`}
      stroke={ART.marking}
      strokeWidth={width}
      strokeDasharray="13 12"
    />
  );
}

/** Side road from `edge` (our edge of the main road) out of the picture, `up` or down; it opens the edge line. */
export function SideRoad({
  x,
  edge,
  width,
  up = false,
  fill = ART.road,
  line = false,
  kerb = false,
}: {
  x: number;
  edge: number;
  width: number;
  up?: boolean;
  fill?: string;
  line?: boolean;
  kerb?: boolean;
}) {
  const [l, r] = [-width / 2, width / 2];
  return (
    <g transform={`translate(${x} ${edge})${up ? " scale(1 -1)" : ""}`}>
      <path d={`M${l - 34} 0H${r + 34}Q${r} 0 ${r} 34V560H${l}V34Q${l} 0 ${l - 34} 0Z`} fill={fill} />
      <rect x={l - 34} y={-12} width={width + 68} height={fill === ART.road ? 14 : 12} fill={ART.road} />
      {kerb && (
        <path
          d={`M${l - 34} 0Q${l} 0 ${l} 34V560M${r} 560V34Q${r} 0 ${r + 34} 0`}
          fill="none"
          stroke={ART.kerb}
          strokeWidth={7}
        />
      )}
      {line && <path d="M0 30V560" stroke={ART.marking} strokeWidth={5} strokeDasharray="30 22" />}
    </g>
  );
}
