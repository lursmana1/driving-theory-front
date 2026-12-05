import type { ReactNode } from "react";
import { ART } from "./art";
import type { SecondTurn } from "./crossroad";
import type { LiveScene, LiveStep } from "./types";

/** Traffic lights drawn large, and what the tickets about them need. */
type At = { x: number; y: number };

const LANE = 62;
const LANE_Y = 122;

/** Lights over the road, seen from the front, each above its own lane with whoever stands in it; `x`, `y`: upper left corner. */
export function LaneLights({
  x,
  y,
  cell = 112,
  lanes,
}: At & { cell?: number; lanes: readonly { light?: ReactNode; art?: ReactNode; artScale?: number }[] }) {
  const width = lanes.length * cell;
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-6} y={LANE_Y} width={width + 12} height={LANE} rx={4} fill={ART.road} stroke={ART.kerb} strokeWidth={4} />
      <path
        d={lanes.slice(1).map((_, i) => `M${(i + 1) * cell} ${LANE_Y + 4}v${LANE - 8}`).join("")}
        stroke={ART.marking}
        strokeWidth={4}
      />
      <path d={`M-6 6H${width + 18}V${LANE_Y + LANE}`} fill="none" stroke={ART.kerb} strokeWidth={7} />
      {lanes.map(({ light, art, artScale = 0.42 }, i) => (
        <g key={i} transform={`translate(${(i + 0.5) * cell} 0)`}>
          <g transform="translate(0 57) scale(1.9)">{light}</g>
          {art && <g transform={`translate(0 ${LANE_Y + LANE / 2}) rotate(-90) scale(${artScale})`}>{art}</g>}
        </g>
      ))}
    </g>
  );
}

/**
 * Signal of a reversible lane: red ✕, yellow arrow into the next lane on the right, green arrow down; dark when not lit.
 * `plain`: without the yellow arrow.
 */
export function LaneSignal({
  x,
  y,
  scale = 1,
  lit = [],
  plain = false,
}: At & { scale?: number; lit?: readonly ("cross" | "aside" | "down")[]; plain?: boolean }) {
  const all = [
    ["cross", ART.brake, "M-10 -10L10 10M10 -10L-10 10"],
    ["aside", ART.signYellow, "M-9 -9L9 9M9 -5V9H-5"],
    ["down", "#35d06a", "M0 -11V10M-9 2L0 11L9 2"],
  ] as const;
  const lamps = all.filter(([name]) => !plain || name !== "aside");
  const half = plain ? 38 : 55;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <rect x={-half} y={-20} width={2 * half} height={40} rx={5} fill={ART.ink} stroke={ART.kerb} strokeWidth={2.5} />
      {lamps.map(([name, color, d], i) => (
        <path
          key={name}
          transform={`translate(${(i - (lamps.length - 1) / 2) * 35} 0)`}
          d={d}
          fill="none"
          stroke={lit.includes(name) ? color : "#3b444f"}
          strokeWidth={5}
        />
      ))}
    </g>
  );
}

/** Lamps of a level crossing above its crosses (`tracks` > 1: one and a half): the left one flashes yellow, the right one is dark. */
export function CrossingLamps({ x, y, tracks = 1 }: At & { tracks?: number }) {
  const crosses = `M-30 -20L30 6M30 -20L-30 6${tracks > 1 ? "M-30 24L0 11L30 24" : ""}`;
  return (
    <g transform={`translate(${x} ${y}) scale(1.7)`} fill="none">
      <path d="M0 -38V34" stroke={ART.kerb} strokeWidth={5} />
      <path d="M-18 -38H18" stroke={ART.kerb} strokeWidth={4} />
      <g stroke={ART.kerb} strokeWidth={2}>
        <circle cx={-18} cy={-38} r={11} fill={ART.ink} />
        <circle cx={18} cy={-38} r={11} fill={ART.ink} />
      </g>
      <g data-flash fill={ART.blinker}>
        <circle cx={-18} cy={-38} r={17} opacity={0.4} />
        <circle cx={-18} cy={-38} r={10} />
      </g>
      <path d={crosses} stroke={ART.signRed} strokeWidth={14} />
      <path d={crosses} stroke={ART.white} strokeWidth={7} />
    </g>
  );
}

/** A second turn of the same vehicle on its way: its number or mark stands on its other side. */
export function withSecondTurn(
  scene: LiveScene,
  of: string,
  turn: Omit<LiveStep, "actors">,
): LiveScene {
  const actor = scene.actors.find((a) => a.id === of)!;
  const again: SecondTurn = {
    ...actor,
    id: `${of}-again`,
    art: null,
    blinker: undefined,
    numberRight: !actor.numberRight,
    secondTurnOf: of,
  };
  return { ...scene, actors: [...scene.actors, again], steps: [...scene.steps, { ...turn, actors: [again.id] }] };
}

/** The same scene `factor` times slower, so a drive without stops leaves time to read. */
export function slower(scene: LiveScene, factor: number): LiveScene {
  return {
    ...scene,
    duration: scene.duration * factor,
    steps: scene.steps.map((s) => ({ ...s, start: s.start * factor, still: s.still * factor })),
    actors: scene.actors.map((a) => ({ ...a, keys: a.keys.map((k) => ({ ...k, t: k.t * factor, v: k.v / factor })) })),
  };
}
