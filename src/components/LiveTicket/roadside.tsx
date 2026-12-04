import type { ReactNode } from "react";
import { ART } from "./art";

/** Top-down (signs: front) drawings beside a straight road; colours are fixed like in `art.tsx`. */
type At = { x: number; y: number };

export function WarningTriangle({ x, y }: At) {
  return (
    <g transform={`translate(${x} ${y}) rotate(90)`} strokeLinejoin="round">
      <path d="M0 -15L16 13H-16Z" fill={ART.white} stroke={ART.signRed} strokeWidth={7} />
    </g>
  );
}

/** Sign 1.15 "steep ascent", big as in the photo's magnifier. */
export function SteepAscentSign({ x, y, percent = 12 }: At & { percent?: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path
        d="M0 -50L58 46H-58Z"
        fill={ART.white}
        stroke={ART.signRed}
        strokeWidth={12}
        strokeLinejoin="round"
      />
      <path d="M-43 39L34 8L48 39Z" fill={ART.ink} />
      <text transform="translate(-5 10) rotate(-22)" textAnchor="middle" fontSize={25} fontWeight={700} fill={ART.ink}>
        {percent}%
      </text>
    </g>
  );
}

export function Guardrail({ x, y, width }: At & { width: number }) {
  return (
    <g strokeWidth={9}>
      <path d={`M${x} ${y + 4}h${width}`} stroke={ART.shadow} />
      <path d={`M${x} ${y}h${width}`} stroke={ART.white} />
      <path d={`M${x} ${y}h${width}`} stroke={ART.ink} strokeDasharray="20 20" />
    </g>
  );
}

/** Broken down, bonnet up; nose to the right. */
export function BrokenCar() {
  return (
    <>
      <rect x={-60} y={-21} width={126} height={52} rx={18} fill={ART.shadow} />
      <rect x={-62} y={-26} width={124} height={52} rx={17} fill={ART.signRed} />
      <path d="M-40 -20H24Q34 0 24 20H-40Q-47 0 -40 -20Z" fill={ART.glass} />
      <rect x={-28} y={-20} width={40} height={40} rx={8} fill="#b3282e" />
      <rect x={34} y={-20} width={24} height={40} rx={5} fill={ART.ink} />
      <path d="M26 -25H38V25H26Z" fill="#f0666b" stroke="#8f1d22" strokeWidth={2} />
      {[-56, 50].map((x) => (
        <g key={x} fill={ART.blinker}>
          <circle cx={x} cy={-21} r={6} />
          <circle cx={x} cy={21} r={6} />
        </g>
      ))}
    </>
  );
}

export function BusStopSign({ x, y }: At) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-22} y={-30} width={44} height={60} rx={4} fill="#1f5fc0" stroke={ART.white} strokeWidth={2.5} />
      <rect x={-17} y={-17} width={34} height={34} fill={ART.white} />
      <path d="M-13 -7H13V7H-13Z" fill={ART.ink} />
      <path d="M-10 -4H10V0H-10Z" fill={ART.white} />
      <circle cx={-7} cy={8} r={3.5} fill={ART.ink} />
      <circle cx={7} cy={8} r={3.5} fill={ART.ink} />
    </g>
  );
}

/** Bus lane: a white arrow over a white bus on blue. */
export function BusLaneSign({ x, y }: At) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-24} y={-27} width={48} height={54} rx={4} fill="#1f5fc0" stroke={ART.white} strokeWidth={2.5} />
      <path d="M0 2V-18M-7 -11L0 -19L7 -11" fill="none" stroke={ART.white} strokeWidth={5} />
      <path d="M-13 7H13V19H-13Z" fill={ART.white} />
      <circle cx={-7} cy={20} r={3} fill={ART.white} />
      <circle cx={7} cy={20} r={3} fill={ART.white} />
    </g>
  );
}

/** Roof of a bus shelter. */
export function Shelter({ x, y, tiled = false }: At & { tiled?: boolean }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={6} y={8} width={150} height={62} fill={ART.shadow} />
      <rect width={150} height={62} rx={3} fill={tiled ? "#b5523c" : "#c3d0da"} />
      <path d={tiled ? "M0 31H150" : "M37 0V62M75 0V62M112 0V62"} stroke={tiled ? "#8d3c2b" : "#93a3b0"} strokeWidth={4} />
    </g>
  );
}

/** The yellow crossed box of the photos: here the car is going to stop. */
export function StopBox({ x, y, width, height }: At & { width: number; height: number }) {
  const [l, r, t, b] = [x - width / 2, x + width / 2, y - height / 2, y + height / 2];
  return (
    <path
      d={`M${l} ${t}H${r}V${b}H${l}ZL${r} ${b}M${r} ${t}L${l} ${b}`}
      fill="rgb(244 196 48 / 0.2)"
      stroke={ART.route}
      strokeWidth={3}
    />
  );
}

/** Painted arrow "straight on", pointing right. */
export function LaneArrow({ x, y, left = false }: At & { left?: boolean }) {
  return (
    <path
      transform={`translate(${x} ${y})${left ? " scale(-1 1)" : ""}`}
      d="M-34 -3H10V-11L34 0L10 11V3H-34Z"
      fill={ART.marking}
    />
  );
}

export function Person({ x, y, shirt }: At & { shirt: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cx={3} cy={4} rx={9} ry={15} fill={ART.shadow} />
      <ellipse rx={8} ry={14} fill={shirt} />
      <circle r={7} fill="#4a3427" />
    </g>
  );
}

/** White triangle with a red edge; its drawing has room from about -20 to 20 and from -14 to 26. */
export function WarningSign({ x, y, children }: At & { children: ReactNode }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M0 -42L48 38H-48Z" fill={ART.white} stroke={ART.signRed} strokeWidth={10} strokeLinejoin="round" />
      {children}
    </g>
  );
}

/** Sign 1.6 "crossing of equal roads". */
export function EqualRoadsSign(at: At) {
  return (
    <WarningSign {...at}>
      <path d="M-13 -5L13 23M13 -5L-13 23" stroke={ART.ink} strokeWidth={8} />
    </WarningSign>
  );
}

/** Sign 1.7.1 "crossing with a minor road". */
export function MinorRoadSign(at: At) {
  return (
    <WarningSign {...at}>
      <path d="M0 -20L9 -8H5V27H-5V-8H-9Z" fill={ART.ink} />
      <path d="M-18 10H18" stroke={ART.ink} strokeWidth={5} />
    </WarningSign>
  );
}

/** Sign 1.12.1 "dangerous bend to the right". */
export function RightBendSign(at: At) {
  return (
    <WarningSign {...at}>
      <path d="M-7 28V8Q-7 0 1 -2L9 -5" fill="none" stroke={ART.ink} strokeWidth={8} />
      <path d="M4 -15L20 -7L8 5Z" fill={ART.ink} />
    </WarningSign>
  );
}

/** Sign 3.20 "no overtaking". */
export function NoOvertakingSign({ x, y }: At) {
  const car = "M-13 9V-2L-9 -11H9L13 -2V9H8V4H-8V9Z";
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={42} fill={ART.white} stroke={ART.signRed} strokeWidth={10} />
      <path d={car} transform="translate(-16 1)" fill={ART.signRed} />
      <path d={car} transform="translate(16 1)" fill={ART.ink} />
    </g>
  );
}

/** "End of the town" with its name in two alphabets. */
export function TownEndSign({ x, y, names }: At & { names: readonly [string, string] }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-72} y={-32} width={144} height={64} rx={4} fill="#1f5fc0" stroke={ART.white} strokeWidth={3} />
      <g fill={ART.white} fontSize={24} fontWeight={700} textAnchor="middle">
        <text y={-5}>{names[0]}</text>
        <text y={22}>{names[1]}</text>
      </g>
      <path d="M-66 28L66 -28" stroke={ART.signRed} strokeWidth={6} />
    </g>
  );
}

/** Sign 5.3 "road for motor vehicles". */
export function MotorVehiclesSign({ x, y }: At) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-28} y={-38} width={56} height={76} rx={5} fill="#1f5fc0" stroke={ART.white} strokeWidth={3} />
      <path d="M-19 14V-1L-12 -15H12L19 -1V14H12V8H-12V14ZM-11 -2H11L7 -10H-7Z" fill={ART.white} fillRule="evenodd" />
    </g>
  );
}

/** Sign 1.21 "children". */
export function ChildrenSign(at: At) {
  return (
    <WarningSign {...at}>
      {[-11, 11].map((x) => (
        <g key={x} transform={`translate(${x} ${x > 0 ? 4 : 2})`}>
          <circle cx={2} cy={-12} r={4.5} fill={ART.ink} />
          <path d="M1 -6L-1 6L-8 17M-1 6L6 11L5 19M-9 -1L1 -5L9 1" fill="none" stroke={ART.ink} strokeWidth={4} />
        </g>
      ))}
    </WarningSign>
  );
}

/** Blue sign "speed hump". */
export function HumpSign({ x, y }: At) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-30} y={-30} width={60} height={60} rx={4} fill="#1f5fc0" stroke={ART.white} strokeWidth={3} />
      <path d="M0 -21L22 19H-22Z" fill={ART.white} />
      <path d="M-13 14Q0 -6 13 14Z" fill={ART.ink} />
    </g>
  );
}

/** Sign 2.4 "give way". */
export function GiveWaySign({ x, y }: At) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M0 26L30 -24H-30Z" fill={ART.white} stroke={ART.signRed} strokeWidth={8} strokeLinejoin="round" />
    </g>
  );
}

/** Length along the road, as in the photos that give one; `open`: it goes on after the picture. */
export function Distance({
  from,
  to,
  y,
  text,
  open = false,
}: {
  from: number;
  to: number;
  y: number;
  text: string;
  open?: boolean;
}) {
  return (
    <g stroke={ART.white} strokeWidth={4} fill="none">
      <path d={`M${from} ${y}H${to}M${from + 12} ${y - 9}L${from} ${y}L${from + 12} ${y + 9}`} />
      {!open && <path d={`M${to - 12} ${y - 9}L${to} ${y}L${to - 12} ${y + 9}`} />}
      <text x={(from + to) / 2} y={y + 30} textAnchor="middle" fontSize={25} fontWeight={700} fill={ART.white} stroke="none">
        {text}
      </text>
    </g>
  );
}
