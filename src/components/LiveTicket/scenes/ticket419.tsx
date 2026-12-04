import { ART, Tree } from "../art";
import { freeform } from "../freeform";
import { Officer } from "../people";
import { RED_CAR } from "../vehicles";

/** The barrier stands open: from above only a short piece of it is seen. */
function Barrier({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-13} y={-13} width={26} height={26} rx={4} fill={ART.ink} />
      <path d="M0 0L-34 -12" stroke={ART.white} strokeWidth={9} />
      <path d="M0 0L-34 -12" stroke={ART.signRed} strokeWidth={9} strokeDasharray="8 8" />
    </g>
  );
}

function CrossingSign({ x, y }: { x: number; y: number }) {
  const cross = "M-22 -12L22 12M-22 12L22 -12M-22 26L0 14L22 26";
  return (
    <g transform={`translate(${x} ${y})`} fill="none">
      <path d={cross} stroke={ART.signRed} strokeWidth={13} />
      <path d={cross} stroke={ART.white} strokeWidth={7} />
    </g>
  );
}

const TRACKS = [128, 184, 240];

/**
 * Ticket 419, copied from its photo: a railway crossing with open barriers. The crossing officer stands with his right side towards the car,
 * his arms are down.
 */
export default freeform({
  scale: 0.78,
  renderWorld: () => (
    <>
      <rect width={1006} height={542} fill={ART.grass} />
      <rect y={98} width={1006} height={172} fill="#8a7a66" />
      {TRACKS.map((y) => (
        <g key={y}>
          <path d={`M4 ${y}H1006`} stroke="#5f4a38" strokeWidth={38} strokeDasharray="9 13" />
          <path d={`M0 ${y - 13}H1006M0 ${y + 13}H1006`} stroke={ART.kerb} strokeWidth={4} />
        </g>
      ))}
      <path d="M-10 420Q250 400 419 330V552H-10Z" fill="#a89c80" />
      <rect x={395} y={-10} width={216} height={562} fill="#a89c80" />
      <rect x={415} y={-10} width={176} height={562} fill={ART.road} />
      {TRACKS.map((y) => (
        <path key={y} d={`M415 ${y - 13}H591M415 ${y + 13}H591`} stroke={ART.kerb} strokeWidth={4} />
      ))}
      <path d="M503 300V552M503 -10V86" stroke={ART.marking} strokeWidth={5} strokeDasharray="30 22" />
      <rect x={740} y={330} width={180} height={130} fill="#a83238" />
      <path d="M740 330L830 395L920 330M740 460L830 395L920 460" fill="none" stroke="#872a2f" strokeWidth={5} />
      <Barrier x={634} y={300} />
      <CrossingSign x={664} y={352} />
      <Barrier x={372} y={70} />
      <Tree x={90} y={50} r={30} />
      <Tree x={240} y={44} r={26} />
      <Tree x={760} y={46} r={30} />
      <Tree x={950} y={300} r={30} />
      <Tree x={130} y={330} r={26} />
      <Officer x={478} y={292} facing="e" arms="down" scale={1.1} />
    </>
  ),
  vehicles: [
    {
      id: "car",
      ...RED_CAR,
      lines: [{ at: [547, 468], heading: -90 }],
      radii: [],
      numberRight: true,
      go: 1.8,
      mark: "go",
      label: { ka: "მსუბუქი", en: "Car", ru: "Легковой" },
      caption: {
        ka: "მარეგულირებელი გვერდით დგას და ხელები ჩამოშვებული აქვს: გზა ღიაა.",
        en: "The officer stands sideways with his arms down: the way is open.",
        ru: "Регулировщик стоит боком, руки опущены: путь открыт.",
      },
    },
  ],
});
