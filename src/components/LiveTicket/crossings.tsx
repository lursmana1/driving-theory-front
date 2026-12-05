import { ART } from "./art";
import { distanceAt, HEIGHT, poseAt } from "./motion";
import type { LiveScene } from "./types";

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

/**
 * Lamps above the crosses of a level crossing (`tracks` > 1: one and a half). Red ones flash in turn, `red` is the one lit in
 * the photo; the left one flashes yellow alone. `yellowFrom`: second the red ones change to yellow.
 */
export function RailSignal({
  x,
  y,
  tracks = 1,
  red,
  yellow = false,
  yellowFrom,
}: At & { tracks?: number; red?: "left" | "right"; yellow?: boolean; yellowFrom?: number }) {
  const crosses = `M-30 -20L30 6M30 -20L-30 6${tracks > 1 ? "M-30 24L0 11L30 24" : ""}`;
  const dark = [-18, 18].map((cx) => <circle key={cx} cx={cx} cy={-38} r={11} fill={ART.ink} />);
  const lit = (cx: number, color: string) => (
    <>
      <circle cx={cx} cy={-38} r={18} fill={color} opacity={0.4} stroke="none" />
      <circle cx={cx} cy={-38} r={10} fill={color} stroke="none" />
    </>
  );
  const [first, second] = red === "left" ? [-18, 18] : [18, -18];
  return (
    <g transform={`translate(${x} ${y}) scale(1.4)`} fill="none" stroke={ART.kerb} strokeWidth={2}>
      <path d="M0 -38V34M-18 -38H18" strokeWidth={5} />
      {dark}
      {red && lit(second, ART.brake)}
      {red && (
        <g data-flash>
          <circle cx={second} cy={-38} r={19} fill={ART.grass} stroke="none" />
          <path d={`M0 -38H${second}`} strokeWidth={5} />
          {dark}
          {lit(first, ART.brake)}
        </g>
      )}
      {yellow && <g data-flash>{lit(-18, ART.blinker)}</g>}
      {yellowFrom !== undefined && (
        <g data-from={yellowFrom} opacity={0}>
          <rect x={-40} y={-58} width={80} height={40} fill={ART.grass} stroke="none" />
          <path d="M0 -38V-18M-18 -38H18" strokeWidth={5} />
          {dark}
          <g data-flash>{lit(-18, ART.blinker)}</g>
        </g>
      )}
      <path d={crosses} stroke={ART.signRed} strokeWidth={14} />
      <path d={crosses} stroke={ART.white} strokeWidth={7} />
    </g>
  );
}

/** Sign 2.4 "no entry without stopping". */
export function StopSign({ x, y }: At) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M0 0V62" stroke={ART.kerb} strokeWidth={6} />
      <path
        d="M-16 -38H16L38 -16V16L16 38H-16L-38 16V-16Z"
        fill={ART.signRed}
        stroke={ART.white}
        strokeWidth={4}
        strokeLinejoin="round"
      />
      <text y={8} textAnchor="middle" fontSize={23} fontWeight={700} fill={ART.white}>
        STOP
      </text>
    </g>
  );
}

/** Stop line across one half of the road, with the piece of the centre line that leads to it (`back` px, to the left of it). */
export function StopLine({ x, centre, edge, back = 60 }: { x: number; centre: number; edge: number; back?: number }) {
  return <path d={`M${x - back} ${centre}H${x}V${edge}`} fill="none" stroke={ART.marking} strokeWidth={8} />;
}

/** Shows the place to stop at, a yellow band across our half; `dashed`: nothing is painted there, it is only level with a sign or a light. */
export function StopHere({ x, top, bottom, dashed = false }: { x: number; top: number; bottom: number; dashed?: boolean }) {
  return (
    <>
      <path d={`M${x} ${top}V${bottom}`} stroke={ART.route} strokeWidth={26} opacity={0.4} />
      {dashed && <path d={`M${x} ${top + 4}V${bottom}`} stroke={ART.route} strokeWidth={6} strokeDasharray="13 9" />}
    </>
  );
}

/** A vehicle that drives up and stops (`haltsAt`) stands there in the last picture too; from there on its way is red, as far as `to`. */
export function stopped(scene: LiveScene, id: string, to: number): LiveScene {
  return {
    ...scene,
    actors: scene.actors.map((actor) => {
      if (actor.id !== id) return actor;
      const waitsAt = distanceAt(actor.keys, scene.duration);
      const { x, y } = poseAt(actor.path, waitsAt);
      return { ...actor, waitsAt, forbidden: [{ type: "line", from: [x, y], to: [to, y] }] };
    }),
  };
}
