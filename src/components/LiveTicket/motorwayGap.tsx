import { ART } from "./art";
import { MotorwaySign } from "./yards";

/** The gap in the strip between the two halves of the motorway. */
const GAP = [480, 770] as const;
/** Middle of the lanes next to the strip. */
export const OURS = 347;
export const OTHER = 193;

/** Motorway seen from above, with a gap in the planted strip (tickets 458 and 1021, the same place). */
export function MotorwayGap() {
  return (
    <>
      <rect width={1006} height={542} fill={ART.grass} />
      <rect y={62} width={1006} height={416} fill={ART.road} />
      <path d="M0 56H1006M0 484H1006" stroke={ART.kerb} strokeWidth={12} />
      <g fill="#7d6f55" stroke={ART.kerb} strokeWidth={8}>
        <rect x={-20} y={244} width={GAP[0] + 20} height={52} rx={10} />
        <rect x={GAP[1]} y={244} width={300} height={52} rx={10} />
      </g>
      <g stroke={ART.marking} strokeWidth={5}>
        <path d={`M0 90H1006M0 450H1006M0 230H${GAP[0]}M${GAP[1]} 230H1006M0 310H${GAP[0]}M${GAP[1]} 310H1006`} />
        <path d="M6 160H1006M6 380H1006" strokeDasharray="30 22" />
      </g>
      <circle cx={420} cy={270} r={8} fill={ART.kerb} />
      <g transform="translate(900 516) scale(0.72)">
        <MotorwaySign x={0} y={0} />
      </g>
    </>
  );
}
