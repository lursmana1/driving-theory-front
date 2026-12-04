import type { ReactNode } from "react";
import { ART, Car, Motorcycle, Truck } from "./art";

/** More vehicles in the size and view of `art.tsx`. */

/** Tank lorry. */
function Tanker({ cab }: { cab: string }) {
  return (
    <>
      <Truck cab={cab} bed="#3b4047" inside="#2b3036" box />
      <rect x={-100} y={-31} width={144} height={62} rx={24} fill="#b9c3cc" />
      <rect x={-94} y={-19} width={132} height={22} rx={11} fill="#e6ebef" />
      <path d="M-56 -30V30M-6 -30V30" stroke="#8b96a1" strokeWidth={4} />
      <circle cx={-31} r={8} fill="#8b96a1" />
    </>
  );
}

function Mixer({ cab }: { cab: string }) {
  return (
    <>
      <Truck cab={cab} bed="#3b4047" inside="#2b3036" box />
      <path d="M-84 -14Q-40 -38 6 -30L42 -18V18L6 30Q-40 38 -84 14Z" fill="#c3cad1" />
      <path d="M-84 -14Q-74 0 -84 14M-50 -27Q-36 0 -50 27M-12 -32Q4 0 -12 32" fill="none" stroke="#8b96a1" strokeWidth={5} />
      <rect x={-104} y={-10} width={24} height={20} rx={4} fill="#79838d" />
    </>
  );
}

function WhiteBus() {
  return (
    <>
      <rect x={-113} y={-28} width={230} height={68} rx={12} fill={ART.shadow} />
      <rect x={-115} y={-34} width={230} height={68} rx={11} fill="#f2f4f6" />
      <path d="M98 -28H107Q112 0 107 28H98Z" fill={ART.glass} />
      <path d="M-102 -29H90M-102 29H90" stroke={ART.glass} strokeWidth={5} />
      <g fill="#cfd6dd">
        <rect x={-80} y={-17} width={46} height={34} rx={5} />
        <rect x={18} y={-17} width={46} height={34} rx={5} />
      </g>
      <g data-light="brake" fill={ART.brake}>
        <rect x={-116} y={-29} width={6} height={12} rx={3} />
        <rect x={-116} y={17} width={6} height={12} rx={3} />
      </g>
    </>
  );
}

/** Small van: a car whose roof goes on to the back. */
function GreenVan() {
  return (
    <>
      <Car body="#1f8a4c" roof="#18703d" />
      <rect x={-55} y={-21} width={70} height={42} rx={7} fill="#18703d" />
      <path d="M-42 -15V15M-24 -15V15M-6 -15V15" stroke="#1f8a4c" strokeWidth={5} />
    </>
  );
}

/** Speed beside the vehicle, on its right. */
export function SpeedTag({ text, y = 56 }: { text: string; y?: number }) {
  return (
    <g transform={`translate(0 ${y})`}>
      <rect x={-52} y={-17} width={104} height={34} rx={17} fill={ART.ink} stroke={ART.white} strokeWidth={2.5} />
      <text y={8} textAnchor="middle" fontSize={23} fontWeight={700} fill={ART.white}>
        {text}
      </text>
    </g>
  );
}

/** Tow rope with red flags from the nose of a vehicle that is towed; `from` = its front. */
export function TowRope({ from, length }: { from: number; length: number }) {
  return (
    <g>
      <path d={`M${from} 0h${length}`} stroke={ART.white} strokeWidth={4} />
      <path d={`M${from + length * 0.3} 0l12 14l6 -14ZM${from + length * 0.62} 0l12 14l6 -14Z`} fill={ART.signRed} />
    </g>
  );
}

const lorry = (art: ReactNode) => ({ art, size: [216, 68] }) as const;

export const BLUE_TANKER = lorry(<Tanker cab="#2c5fd0" />);
export const RED_TANKER = lorry(<Tanker cab="#d6343a" />);
export const MIXER = lorry(<Mixer cab="#3aa0e0" />);
export const WHITE_BUS = { art: <WhiteBus />, size: [230, 68] } as const;
export const GREEN_VAN = { art: <GreenVan />, size: [124, 52] } as const;
export const BLUE_SIDECAR = { art: <Motorcycle body="#1fa3b3" sidecar />, size: [86, 60] } as const;
