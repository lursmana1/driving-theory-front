import { ART } from "../art";
import { Crosswalk, SideRoad } from "../crossings";
import { Sign } from "../crossroad";
import { BLUE_TANKER } from "../lorries";
import { treeRow } from "../placesC";
import { roadway } from "../roadway";
import { RED_CAR } from "../vehicles";

/** Ticket 277, copied from its photo: on the main road the tanker turns left, and the red car passes it on the right. */
export default roadway({
  lane: 106,
  oncoming: 1,
  ours: 1,
  centreY: 240,
  scale: 0.68,
  grass: [[0, 0, 500, 80], [780, 0, 226, 80], [0, 420, 500, 122], [780, 420, 226, 122]],
  trees: [...treeRow(40, 0, 480), ...treeRow(40, 790), ...treeRow(490, 0, 240), ...treeRow(490, 790)],
  surface: (
    <>
      <SideRoad x={640} edge={134} width={170} up kerb />
      <SideRoad x={640} edge={346} width={170} kerb />
      <Crosswalk x={505} top={134} bottom={346} width={40} />
      <Crosswalk x={790} top={134} bottom={346} width={40} />
      <path d="M565 78H718M565 402H718" stroke={ART.marking} strokeWidth={36} strokeDasharray="13 12" />
    </>
  ),
  markings: <path d="M0 240H465M830 240H1006" />,
  objects: (
    <>
      <Sign type="main" x={290} y={410} />
      <g transform="translate(290 470)">
        <rect x={-24} y={-24} width={48} height={48} rx={3} fill={ART.white} stroke={ART.ink} strokeWidth={2} />
        <path d="M0 -20V20M-20 0H20" stroke={ART.ink} strokeWidth={3} />
        <path d="M0 22V0H22" fill="none" stroke={ART.ink} strokeWidth={8} />
      </g>
    </>
  ),
  vehicles: [
    {
      id: "red",
      ...RED_CAR,
      x: 120,
      y: 296,
      speed: 160,
      shifts: [[150, 300, 323], [580, 780, 296]],
      blinker: "right",
      go: 0.6,
      still: 3,
      numberRight: true,
      mark: "go",
      label: { ka: "მსუბუქი", en: "Car", ru: "Легковой" },
      caption: {
        ka: "სატვირთო მარცხნივ უხვევს: ასეთ დროს მარჯვნიდან გასწრება ნებადართულია.",
        en: "The lorry is turning left, so it may be overtaken on the right.",
        ru: "Грузовик поворачивает налево, поэтому его можно обогнать справа.",
      },
    },
    {
      id: "lorry",
      ...BLUE_TANKER,
      x: 400,
      y: 268,
      heading: 0,
      parked: true,
      moves: [182, [100, -90]],
      blinker: "left",
      go: 5,
      mark: "go",
      label: { ka: "სატვირთო", en: "Lorry", ru: "Грузовик" },
      caption: {
        ka: "სატვირთოს მარცხნივ მოხვევა არ ეკრძალება.",
        en: "The lorry may turn left.",
        ru: "Грузовику поворачивать налево не запрещено.",
      },
    },
  ],
});
