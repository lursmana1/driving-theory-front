import type { ReactNode } from "react";
import { ART, Car, Truck } from "./art";
import { RAD, type Segment } from "./motion";
import { WarningSign } from "./roadside";
import type { LiveActor, LiveScene } from "./types";

/** Signs, loads and small helpers for the tickets about where you may drive. */

type At = { x: number; y: number };

const BLUE = "#1f5fc0";
const PAVING = "#a79d92";

/** Adds to finished actors what the templates can't say (a towed car is `partOf` its tower, a red route on a crossroad). */
export function withActors(
  scene: LiveScene,
  extra: Record<string, Partial<LiveActor>>,
): LiveScene {
  return { ...scene, actors: scene.actors.map((a) => ({ ...a, ...extra[a.id] })) };
}

/** Upwards from `from`, with an S to `dx` px beside it between two heights, and out of the picture. */
export function upwards([x, y]: readonly [number, number], [start, end]: readonly [number, number], dx: number): Segment[] {
  const side = Math.sign(dx);
  const length = start - end;
  const angle = (2 * Math.atan(Math.abs(dx) / length)) / RAD;
  const r = length / (2 * Math.sin(angle * RAD));
  const [a, b] = side > 0 ? [180, 0] : [0, 180];
  const turned = side * angle;
  return [
    { type: "line", from: [x, y], to: [x, start] },
    { type: "arc", center: [x + side * r, start], r, from: a, to: a + turned },
    { type: "arc", center: [x + dx - side * r, end], r, from: b + turned, to: b },
    { type: "line", from: [x + dx, end], to: [x + dx, -90] },
  ];
}

/** Round red and white sign. */
function BanSign({ x, y, r = 34, children }: At & { r?: number; children: ReactNode }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r} fill={ART.white} stroke={ART.signRed} strokeWidth={8} />
      {children}
    </g>
  );
}

/** Round blue sign. */
function MustSign({ x, y, r = 30, children }: At & { r?: number; children: ReactNode }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r} fill={BLUE} stroke={ART.white} strokeWidth={3} />
      {children}
    </g>
  );
}

function SquareSign({ x, y, w = 60, h = 60, children }: At & { w?: number; h?: number; children: ReactNode }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={4} fill={BLUE} stroke={ART.white} strokeWidth={3} />
      {children}
    </g>
  );
}

/** Sign 4.1.1: only straight on. */
export function StraightOnlySign(at: At) {
  return (
    <MustSign {...at}>
      <path d="M0 19V-15M-10 -7L0 -18L10 -7" fill="none" stroke={ART.white} strokeWidth={6} />
    </MustSign>
  );
}

/** Sign 4.2.2: pass the obstacle on the left. */
export function PassLeftSign(at: At) {
  return (
    <MustSign {...at}>
      <path d="M15 -15L-11 11M-13 -3V13H3" fill="none" stroke={ART.white} strokeWidth={6} />
    </MustSign>
  );
}

function WheelchairIcon({ color }: { color: string }) {
  return (
    <g fill="none" stroke={color} strokeWidth={3}>
      <circle cx={-2} cy={-10} r={2.6} fill={color} stroke="none" />
      <path d="M-2 -6V2H6L9 10" />
      <path d="M-5 -1A7.5 7.5 0 1 0 5 8" />
    </g>
  );
}

/** Plate 8.18: the sign above doesn't count for a person with a disability. */
export function ExceptDisabledPlate({ x, y }: At) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-32} y={-17} width={64} height={34} rx={2} fill={ART.white} stroke={ART.ink} strokeWidth={2} />
      <WheelchairIcon color={ART.ink} />
      <path d="M-27 14L27 -14" stroke={ART.signRed} strokeWidth={5} />
    </g>
  );
}

/** A car with the badge "person with a disability" behind its rear window. */
export function disabledCar(body: string, roof: string) {
  return {
    art: (
      <>
        <Car body={body} roof={roof} />
        <g transform="translate(-36 0) rotate(90)">
          <rect x={-15} y={-15} width={30} height={30} rx={3} fill="#ffe14a" stroke={ART.ink} strokeWidth={2} />
          <WheelchairIcon color={ART.ink} />
        </g>
      </>
    ),
    size: [124, 52],
  } as const;
}

/** Sign 5.15.2 over one lane. `loop`: straight on, and to the right with a loop to the left. */
export function LaneSign({ x, y, way }: At & { way: "up" | "upLeft" | "right" | "loop" }) {
  const arrows = {
    up: "M0 22V-17M-9 -9L0 -19L9 -9",
    upLeft: "M7 22V-18M0 -11L7 -20L14 -11M7 6H-17M-10 -1L-18 6L-10 13",
    right: "M-8 22V-6H13M5 -14L14 -6L5 2",
    loop: "M-9 22V-18M-16 -11L-9 -20L-2 -11M-9 13H8Q19 13 19 3Q19 -7 7 -8M12 -15L4 -8L12 -1",
  };
  return (
    <SquareSign x={x} y={y} w={54} h={54}>
      <path d={arrows[way]} fill="none" stroke={ART.white} strokeWidth={5} />
    </SquareSign>
  );
}

/** Painted arrow in our lane, pointing up. */
export function UpArrow({ x, y, way = "up" }: At & { way?: "up" | "upLeft" | "right" }) {
  const arrows = {
    up: "M0 30V-18M-8 -10L0 -22L8 -10",
    upLeft: "M4 30V-18M-4 -10L4 -22L12 -10M4 14L-12 0M-13 11V-1H-2",
    right: "M-6 30V4Q-6 -6 4 -6H8M3 -14L12 -6L3 2",
  };
  return (
    <path transform={`translate(${x} ${y})`} d={arrows[way]} fill="none" stroke={ART.marking} strokeWidth={6} />
  );
}

const CYCLE = "M-11 5L-4 -6H7L12 5M-4 -6L2 5L7 -6M-11 5H2M-7 -9H-2M6 -10H10";

/** Sign 4.4: cycle path. */
export function CyclePathSign(at: At) {
  return (
    <MustSign {...at} r={34}>
      <g fill="none" stroke={ART.white} strokeWidth={3}>
        <path d={CYCLE} />
        <circle cx={-12} cy={5} r={8} />
        <circle cx={13} cy={5} r={8} />
      </g>
    </MustSign>
  );
}

/** Sign 3.5: no motorcycles. */
export function NoMotorcyclesSign(at: At) {
  return (
    <BanSign {...at} r={42}>
      <g fill="none" stroke={ART.ink} strokeWidth={5}>
        <circle cx={-18} cy={9} r={8} />
        <circle cx={18} cy={9} r={8} />
        <path d="M-18 8L-7 -2H8L18 9L9 -13H3M-22 -5H-8" strokeLinejoin="round" />
      </g>
      <path d="M-8 -5H9L5 8H-6Z" fill={ART.ink} />
    </BanSign>
  );
}

/** Sign 3.11 as in the photo: no vehicles heavier than 7 t. */
export function WeightSign(at: At) {
  return (
    <BanSign {...at} r={44}>
      <path d="M-10 -20H30V10H-10ZM-30 10V-4L-24 -13H-13V10Z" fill={ART.ink} />
      <circle cx={-20} cy={12} r={6} fill={ART.ink} stroke={ART.white} strokeWidth={2} />
      <circle cx={17} cy={12} r={6} fill={ART.ink} stroke={ART.white} strokeWidth={2} />
      <text x={10} y={2} textAnchor="middle" fontSize={21} fontWeight={700} fill={ART.white}>
        7т
      </text>
    </BanSign>
  );
}

/** Sign 3.7: no trailers, no towing. */
export function NoTrailerSign(at: At) {
  return (
    <BanSign {...at} r={42}>
      <path d="M-14 -13H25V6H-14ZM-28 2H-14V7H-28Z" fill={ART.ink} />
      <circle cx={7} cy={9} r={7} fill={ART.ink} stroke={ART.white} strokeWidth={2} />
    </BanSign>
  );
}

/** White sign "end of the town". */
export function WhiteTownEndSign({ x, y }: At) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-66} y={-31} width={132} height={62} rx={3} fill={ART.white} stroke={ART.ink} strokeWidth={2} />
      <g fill={ART.ink} fontSize={23} fontWeight={700} textAnchor="middle">
        <text y={-6}>ძეგვი</text>
        <text y={21}>DZEGVI</text>
      </g>
      <path d="M-58 26L58 -26" stroke={ART.signRed} strokeWidth={6} />
    </g>
  );
}

/** Men at work, on the barrier in front of the heap. */
export function RoadWorksSign(at: At) {
  return (
    <WarningSign {...at}>
      <circle cx={4} cy={-10} r={5} fill={ART.ink} />
      <path d="M2 -3L-7 10L-12 26M-5 10L4 17L5 27M0 0L-14 7M-18 2L-5 14" fill="none" stroke={ART.ink} strokeWidth={5} />
      <path d="M8 28Q17 12 27 28Z" fill={ART.ink} />
    </WarningSign>
  );
}

/** A heap of earth on the road behind a barrier; drivers come from the left. */
export function EarthHeap({ x, y }: At) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M-28 -32Q-4 -50 28 -36Q60 -26 54 2Q58 34 24 38Q-14 48 -30 30Q-42 2 -28 -32Z" fill="#5d4a38" />
      <path d="M-14 -20Q8 -34 26 -20Q40 -4 28 14Q6 28 -12 14Q-24 0 -14 -20Z" fill="#7a6249" />
      <path d="M-50 -36V36" stroke={ART.white} strokeWidth={9} />
      <path d="M-50 -36V36" stroke={ART.signRed} strokeWidth={9} strokeDasharray="12 12" />
    </g>
  );
}

/** Sign "place to rest" with its distance. */
export function RestPlaceSign({ x, y }: At) {
  return (
    <SquareSign x={x} y={y} w={62} h={84}>
      <rect x={-23} y={-34} width={46} height={48} fill={ART.white} />
      <path d="M6 -30L16 -14H11L19 0H9V10H3V0H-7L1 -14H-4ZM-19 0H-6V3H-9V10H-12V3H-14V10H-17V3H-19Z" fill={ART.ink} />
      <text y={34} textAnchor="middle" fontSize={19} fontWeight={700} fill={ART.white}>
        800 m
      </text>
    </SquareSign>
  );
}

/** Sign "tram stop". */
export function TramStopSign({ x, y }: At) {
  return (
    <SquareSign x={x} y={y} w={56} h={74}>
      <rect x={-21} y={-21} width={42} height={42} fill={ART.white} />
      <path d="M-15 -5H15V10H-15ZM-6 -5L0 -14L6 -5M-17 15H17" fill="none" stroke={ART.ink} strokeWidth={3} />
      <path d="M-11 -1H11V4H-11Z" fill={ART.ink} />
    </SquareSign>
  );
}

/** Blue sign "crosswalk". */
export function CrosswalkSign({ x, y }: At) {
  return (
    <SquareSign x={x} y={y} w={50} h={50}>
      <path d="M0 -20L21 18H-21Z" fill={ART.white} />
      <circle cx={1} cy={-6} r={3} fill={ART.ink} />
      <path d="M0 -2V5L-5 14M0 5L5 14M-5 1H5" fill="none" stroke={ART.ink} strokeWidth={3} />
    </SquareSign>
  );
}

/** "BUS" painted on the lane, read by drivers who come from the left, or from the right. */
export function BusWord({ x, y, fromRight = false }: At & { fromRight?: boolean }) {
  return (
    <text
      transform={`translate(${x} ${y}) rotate(${fromRight ? -90 : 90}) scale(1 1.7)`}
      y={8}
      textAnchor="middle"
      fontSize={23}
      fontWeight={700}
      fill={ART.signYellow}
    >
      BUS
    </text>
  );
}

/** Paving of a yard behind the kerb line. */
export function Paving({ x, y, width, height }: At & { width: number; height: number }) {
  return <rect x={x} y={y} width={width} height={height} fill={PAVING} />;
}

/** A towed vehicle: drives as `traffic`, but is the back part of its tower, without a number and a route of its own. */
export function withTowed(scene: LiveScene, towed: string, tower: string): LiveScene {
  return {
    ...scene,
    actors: scene.actors.map((actor) => {
      if (actor.id !== towed) return actor;
      const { id, art, size, path, keys, waitsAt } = actor;
      return { id, art, size, path, keys, waitsAt, partOf: tower };
    }),
  };
}

/** Vehicles of a crossroad that are only there to be overtaken: no turn, number or route. */
export function withTraffic(scene: LiveScene, ids: readonly string[], of: string): LiveScene {
  return {
    ...scene,
    steps: scene.steps.map((s) => ({ ...s, actors: s.actors.filter((id) => !ids.includes(id)) })),
    actors: scene.actors.map((a) => (ids.includes(a.id) ? { ...a, traffic: true, partOf: of } : a)),
  };
}

/** The signs that hang over our lanes, from the left lane to the right one, beside the road. */
export function LaneSigns({ x, y, ways }: At & { ways: readonly Parameters<typeof LaneSign>[0]["way"][] }) {
  return (
    <>
      <path d={`M${x - 36} ${y}H${x + (ways.length - 1) * 68 + 36}`} stroke={ART.ink} strokeWidth={6} />
      {ways.map((way, i) => (
        <LaneSign key={i} x={x + i * 68} y={y} way={way} />
      ))}
    </>
  );
}

/** Orange road-service tank lorry with its yellow light on the cab. */
export const SERVICE_TRUCK = {
  art: (
    <>
      <Truck cab="#ef7d22" bed="#3b4047" inside="#2b3036" box />
      <rect x={-100} y={-31} width={144} height={62} rx={24} fill="#b9c3cc" />
      <rect x={-94} y={-19} width={132} height={22} rx={11} fill="#e6ebef" />
      <path d="M-56 -30V30M-6 -30V30" stroke="#8b96a1" strokeWidth={4} />
      <g data-beacon="0">
        <circle cx={70} r={24} fill={ART.blinker} opacity={0.35} />
        <circle cx={70} r={12} fill={ART.signYellow} stroke={ART.white} strokeWidth={2} />
      </g>
    </>
  ),
  size: [216, 68],
} as const;
