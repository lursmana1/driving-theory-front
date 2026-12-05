import { ART } from "./art";
import { HEIGHT, type MotionKey, type Segment } from "./motion";
import type { LiveActor, LiveScene, LiveStep } from "./types";

/**
 * A train on a level crossing. One drawing may be 240 px long at most, so each carriage is two pieces that drive one behind the
 * other.
 */
const PIECE = 224;
const HALF = 31;

type PieceKind = "head" | "front" | "back" | "tail";

/** Facing right; `head` and `front` are front halves of a carriage, `back` and `tail` the halves behind them. */
function TrainPiece({ kind }: { kind: PieceKind }) {
  const [l, r] = [-PIECE / 2, PIECE / 2];
  const front = kind === "head" ? `H${r - 84}Q${r - 10} ${-HALF + 2} ${r - 2} 0Q${r - 10} ${HALF - 2} ${r - 84} ${HALF}` : `H${r - 5}V${HALF}`;
  const back = kind === "tail" || kind === "back" ? l + 5 : l - 0.5;
  const body = `M${back} ${-HALF}${kind === "back" || kind === "tail" ? `H${r + 0.5}V${HALF}` : front}H${back}Z`;
  const inner = kind === "head" ? r - 92 : r;
  return (
    <>
      <path d={body} fill={ART.shadow} transform="translate(6 7)" />
      {kind === "back" && <rect x={l - 6} y={-22} width={14} height={44} fill={ART.ink} />}
      <path d={body} fill="#f2f4f6" />
      <path d={`M${back} ${-HALF + 5}H${inner}M${back} ${HALF - 5}H${inner}`} stroke={ART.signRed} strokeWidth={8} />
      <rect x={kind === "front" ? l : l + 18} y={-13} width={kind === "head" ? 96 : PIECE - 18} height={26} fill="#c3cad1" />
      <path
        d={[-70, -30, 10].map((x) => `M${x} -13V13`).join("")}
        stroke="#98a2ad"
        strokeWidth={4}
      />
      {kind === "head" && (
        <>
          <path d={`M${r - 92} ${-HALF + 1}Q${r - 66} 0 ${r - 92} ${HALF - 1}L${r - 106} ${HALF - 1}Q${r - 84} 0 ${r - 106} ${-HALF + 1}Z`} fill={ART.signRed} />
          <path d={`M${r - 62} -21Q${r - 26} -17 ${r - 24} 0Q${r - 26} 17 ${r - 62} 21Q${r - 50} 0 ${r - 62} -21Z`} fill={ART.glass} />
        </>
      )}
      {kind === "tail" && (
        <>
          <rect x={l + 5} y={-HALF} width={9} height={HALF * 2} fill={ART.glass} />
          <path d={`M${l + 4} -24V-15M${l + 4} 15V24`} stroke={ART.brake} strokeWidth={6} />
        </>
      )}
    </>
  );
}

type TrainConfig = {
  /** The middle of its track. */
  x: number;
  /** Up or down in the picture. */
  up?: boolean;
  /** Where its front is at the start; it may be out of the picture already, or not in it yet. */
  front: number;
  /** In whole carriages. */
  carriages: number;
  speed?: number;
  /** Where its front is in the last picture. */
  lastFront: number;
};

/** The pieces, from the front; they drive until the last one has left the picture. Each is a part of the next one towards `lead`. */
function trainActors({ x, up = false, front, carriages, speed = 300, lastFront }: TrainConfig, lead: "head" | "tail"): LiveActor[] {
  const dir = up ? -1 : 1;
  const count = carriages * 2;
  const [first, step] = lead === "head" ? [0, -1] : [count - 1, 1];
  const total = (up ? front : HEIGHT - front) + count * PIECE + 20;
  const keys: MotionKey[] = [
    { t: 0, d: 0, v: speed },
    { t: total / speed, d: total, v: speed },
  ];
  return Array.from({ length: count }, (_, i): LiveActor => {
    const y = front - dir * (i + 0.5) * PIECE;
    const kind = i === 0 ? "head" : i === count - 1 ? "tail" : i % 2 ? "back" : "front";
    const path: Segment[] = [{ type: "line", from: [x, y], to: [x, y + dir * total] }];
    return {
      id: `train${i}`,
      art: <TrainPiece kind={kind} />,
      size: [PIECE, HALF * 2],
      path,
      keys,
      waitsAt: (lastFront - front) * dir,
      ...(i !== first && { partOf: `train${i + step}` }),
    };
  });
}

/** A train goes past in front of those who wait. `turn`: it is the first turn, with the number on its tail, and the next one starts at `until`. */
export function withTrain(
  scene: LiveScene,
  config: TrainConfig,
  turn?: Omit<LiveStep, "actors" | "start"> & { until: number },
): LiveScene {
  const train = trainActors(config, turn ? "tail" : "head");
  const duration = Math.max(scene.duration, train[0].keys[1].t);
  if (!turn) {
    const [head, ...rest] = train;
    const traffic = { ...head, traffic: true, partOf: scene.steps[0].actors[0] };
    return { ...scene, duration, actors: [...scene.actors, traffic, ...rest] };
  }
  const { until, ...step } = turn;
  const [next, ...others] = scene.steps;
  return {
    ...scene,
    duration,
    actors: [...scene.actors, ...train],
    steps: [{ ...step, actors: [train[train.length - 1].id], start: 0 }, { ...next, start: until }, ...others],
  };
}
