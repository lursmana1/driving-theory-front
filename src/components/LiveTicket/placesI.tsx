import { ART, Bus, Car } from "./art";

/** Vehicles of agent I's tickets that the shared drawings don't have. */

/** Blue trolleybus: the bus drawing in blue, with its two poles on the roof. */
export const TROLLEYBUS = {
  art: (
    <>
      <Bus />
      <rect x={-108} y={-34} width={204} height={68} fill="#2f7fd6" />
      <path d="M-102 -29H90M-102 29H90" stroke={ART.glass} strokeWidth={5} />
      <g fill="#2466b3">
        <rect x={-80} y={-17} width={46} height={34} rx={5} />
        <rect x={18} y={-17} width={46} height={34} rx={5} />
      </g>
      <path d="M40 -8L-100 -12M40 8L-100 12" stroke={ART.ink} strokeWidth={4} strokeLinecap="round" />
    </>
  ),
  size: [230, 68],
} as const;

/** Orange road-service car with its yellow light on the roof (no priority). */
export const SERVICE_CAR = {
  art: (
    <>
      <Car body="#ef7d22" roof="#d96a14" />
      <g data-beacon="0">
        <circle cx={-6} r={20} fill={ART.blinker} opacity={0.35} />
        <circle cx={-6} r={10} fill={ART.signYellow} stroke={ART.white} strokeWidth={2} />
      </g>
    </>
  ),
  size: [124, 52],
} as const;

export const ORANGE_CAR = { art: <Car body="#f08a1c" roof="#d97a12" />, size: [124, 52] } as const;
export const PURPLE_CAR = { art: <Car body="#8e5bd6" roof="#7a49c0" />, size: [124, 52] } as const;
