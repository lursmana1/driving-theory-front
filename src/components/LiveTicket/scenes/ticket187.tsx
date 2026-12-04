import { ART, LightHead, Tree } from "../art";
import { freeform, ROLL, withWrongWay } from "../freeform";
import { LaneSign } from "../placesD";
import { BLACK_CAR, GREEN_CAR, WHITE_CAR } from "../vehicles";

/** Middle of our four lanes; the left two turn left, the right two turn right, an island stands between them. */
const LANES = [339, 417, 495, 573] as const;

function World() {
  return (
    <>
      <rect width={1006} height={542} fill={ART.pavement} />
      <rect y={-10} width={1006} height={46} fill={ART.roofEdge} />
      <path
        d="M-10 60H1016V250H646Q612 250 612 284V552H300V284Q300 250 266 250H-10Z"
        fill={ART.road}
        stroke={ART.kerb}
        strokeWidth={7}
      />
      <g stroke={ART.kerb} strokeWidth={14} strokeLinecap="round">
        <path d="M20 122H330M400 122H990" />
        <path d="M20 122H330M400 122H990" stroke={ART.ink} strokeWidth={8} strokeDasharray="22 22" strokeLinecap="butt" />
      </g>
      <g stroke={ART.marking} strokeWidth={5}>
        <path d="M660 190H1006M240 190H0" strokeDasharray="30 22" />
        <path d="M456 330V552" strokeDasharray="60 16" />
        <path d="M378 330V552M534 330V552" strokeDasharray="30 22" />
        <path d="M304 318H428M484 318H608" strokeWidth={7} />
        <path d="M312 290H430M484 290H606" strokeWidth={28} strokeDasharray="13 10" />
      </g>
      <path
        d="M456 250L476 304H436Z"
        fill="#b5624f"
        stroke={ART.kerb}
        strokeWidth={6}
        strokeLinejoin="round"
      />
      {LANES.map((x, i) => (
        <g key={x} transform={`translate(${x} 82) scale(${i < 2 ? -0.95 : 0.95} 0.95)`}>
          <LaneSign x={0} y={0} way="right" />
        </g>
      ))}
      <g transform="translate(670 330) scale(1.5)">
        <LightHead green="right" />
      </g>
      <Tree x={90} y={360} r={34} />
      <Tree x={200} y={450} r={30} />
      <Tree x={820} y={340} r={32} />
      <Tree x={910} y={460} r={34} />
    </>
  );
}

/**
 * Ticket 187, copied from its photo: the signs give the left two lanes to the left turn and the right two to the right turn. The black car
 * wants to go round the island on the left and then turn right.
 */
export default withWrongWay(
  freeform({
    scale: 0.64,
    renderWorld: () => <World />,
    vehicles: [
      {
        id: "white",
        ...WHITE_CAR,
        lines: [
          { at: [LANES[2], 368 + ROLL], heading: -90 },
          { at: [600, 158], heading: 0 },
        ],
        radii: [100],
        blinker: "right",
        go: 0,
        mark: "go",
        label: { ka: "თეთრი, მწვანე", en: "White, green", ru: "Белый, зелёный" },
        caption: {
          ka: "თეთრი და მწვანე მარჯვნივ მოსახვევ ზოლებში არიან და მარჯვნივ უხვევენ.",
          en: "White and green are in the right-turn lanes, and they turn right.",
          ru: "Белый и зелёный стоят в полосах для поворота направо и поворачивают направо.",
        },
      },
      {
        id: "green",
        ...GREEN_CAR,
        lines: [
          { at: [LANES[3], 368 + ROLL], heading: -90 },
          { at: [650, 218], heading: 0 },
        ],
        radii: [70],
        blinker: "right",
        numberRight: true,
        go: 0,
      },
      {
        id: "black",
        ...BLACK_CAR,
        lines: [
          { at: [LANES[2], 464 + ROLL], heading: -90 },
          { at: [600, 158], heading: 0 },
        ],
        radii: [100],
        blinker: "right",
        go: 4,
        mark: "stop",
        label: { ka: "შავი", en: "Black", ru: "Чёрный" },
        caption: {
          ka: "კუნძულის მარცხნივ მხოლოდ მარცხნივ უხვევენ: შავი თავის ზოლში უნდა დარჩეს.",
          en: "Left of the island you may only turn left, so black has to stay in its own lane.",
          ru: "Слева от островка поворачивают только налево: чёрный должен остаться в своей полосе.",
        },
      },
    ],
  }),
  "black",
  [[60, -40], 116, [105, 130], 330],
);
