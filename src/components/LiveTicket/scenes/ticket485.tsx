import { ART } from "../art";
import { Crosswalk, SideRoad } from "../crossings";
import { RAD } from "../motion";
import { BusWord } from "../placesD";
import { roadway } from "../roadway";
import { BLUE_CAR, BUS } from "../vehicles";

/** Into the bus lane: 62 px to the side over 220 px. */
const ANGLE = (2 * Math.atan(62 / 220)) / RAD;
const R = 220 / (2 * Math.sin(ANGLE * RAD));

/**
 * Ticket 485, copied from its photo, where both come towards us: so they drive to the left here. The right lane is a bus lane behind a dashed
 * line: whoever turns right moves into it first, but lets the bus pass.
 */
export default roadway({
  lane: 62,
  oncoming: 2,
  ours: 2,
  centreY: 336,
  centre: "double",
  scale: 0.66,
  surface: (
    <>
      <rect x={0} y={0} width={262} height={165} fill={ART.roofEdge} />
      <rect x={9} y={9} width={244} height={147} fill={ART.roof} />
      <rect x={440} y={0} width={566} height={165} fill={ART.roofEdge} />
      <rect x={449} y={9} width={548} height={147} fill={ART.roof} />
      <SideRoad x={352} edge={212} width={112} up kerb />
      <path d="M302 152H402" stroke={ART.marking} strokeWidth={30} strokeDasharray="12 11" />
      <BusWord x={165} y={243} fromRight />
      <BusWord x={660} y={243} fromRight />
    </>
  ),
  objects: <Crosswalk x={510} top={212} bottom={460} width={46} />,
  trees: [
    [470, 190, 14],
    [600, 190, 14],
    [730, 190, 14],
    [860, 190, 14],
    [980, 190, 14],
    [120, 500, 26],
    [300, 500, 26],
    [480, 500, 26],
    [660, 500, 26],
    [840, 500, 26],
  ],
  vehicles: [
    {
      id: "bus",
      ...BUS,
      x: 800,
      y: 243,
      oncoming: true,
      numberRight: true,
      speed: 190,
      go: 0,
      label: { ka: "ავტობუსი", en: "Bus", ru: "Автобус" },
      caption: {
        ka: "მარჯვენა ზოლი ავტობუსებისთვისაა, ამიტომ ჯერ ავტობუსი გაატარე.",
        en: "The right lane is for buses, so let the bus pass first.",
        ru: "Правая полоса для автобусов, поэтому сначала пропусти автобус.",
      },
    },
    {
      id: "car",
      ...BLUE_CAR,
      x: 890,
      y: 305,
      heading: 180,
      moves: [70, [R, ANGLE], [R, -ANGLE], 172, [50, 90]],
      blinker: "right",
      go: 2,
      still: 4.2,
      label: { ka: "მსუბუქი", en: "Car", ru: "Легковой" },
      caption: {
        ka: "მერე წყვეტილი ხაზით გადადი მარჯვენა ზოლში და იქიდან მოუხვიე.",
        en: "Then cross the dashed line into the right lane and turn from there.",
        ru: "Потом через прерывистую линию перестройся в правую полосу и поверни из неё.",
      },
    },
  ],
});
