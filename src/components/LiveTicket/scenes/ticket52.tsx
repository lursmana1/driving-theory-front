import { ART } from "../art";
import { Crosswalk, SideRoad } from "../crossings";
import { roadway } from "../roadway";
import { BLACK_CAR, GREEN_CAR, GREY_CAR, RED_CAR, WHITE_CAR, YELLOW_CAR } from "../vehicles";

/**
 * Ticket 52, copied from its photo: three lanes each way, a crossroad in the middle. Red and white are in our leftmost lane; the yellow car
 * overtakes the grey one in the leftmost lane of the other side; green is already behind the junction.
 */
export default roadway({
  lane: 56,
  oncoming: 3,
  ours: 3,
  centreY: 271,
  scale: 0.58,
  surface: (
    <>
      <SideRoad x={560} edge={103} width={112} up kerb line />
      <SideRoad x={560} edge={439} width={112} kerb line />
      <Crosswalk x={672} top={103} bottom={439} width={40} />
      <path
        d="M508 76H612M508 466H612"
        stroke={ART.marking}
        strokeWidth={30}
        strokeDasharray="13 10"
      />
    </>
  ),
  markings: (
    <>
      <path d="M0 266H490M0 276H490M700 266H1006M700 276H1006" strokeWidth={4} />
      <path
        d="M6 159H490M6 215H490M6 327H490M6 383H490M706 159H1006M706 215H1006M706 327H1006M706 383H1006"
        strokeDasharray="30 22"
      />
    </>
  ),
  trees: [
    [90, 52, 26],
    [230, 58, 28],
    [370, 50, 26],
    [770, 54, 28],
    [910, 50, 26],
    [110, 492, 28],
    [260, 488, 26],
    [400, 494, 28],
    [760, 490, 26],
    [900, 494, 28],
  ],
  vehicles: [
    {
      id: "white",
      ...WHITE_CAR,
      x: 440,
      y: 299,
      moves: [78, [70, -90]],
      speed: 120,
      blinker: "left",
      go: 0,
      mark: "go",
      label: { ka: "თეთრი, ყვითელი, მწვანე", en: "White, yellow, green", ru: "Белый, жёлтый, зелёный" },
      caption: {
        ka: "თეთრი მარცხნივ უხვევს, ყვითელი უსწრებს: ამისთვის მარცხენა ზოლი დასაშვებია.",
        en: "White turns left and yellow overtakes: the leftmost lane may be used for that.",
        ru: "Белый поворачивает налево, жёлтый обгоняет: для этого левую полосу занимать можно.",
      },
    },
    {
      id: "yellow",
      ...YELLOW_CAR,
      x: 450,
      y: 187,
      oncoming: true,
      shifts: [[440, 240, 243]],
      speed: 170,
      blinker: "left",
      numberRight: true,
      go: 0,
    },
    {
      id: "green",
      ...GREEN_CAR,
      x: 760,
      y: 411,
      shifts: [[765, 965, 355]],
      blinker: "left",
      go: 0,
    },
    { id: "grey", ...GREY_CAR, x: 280, y: 187, oncoming: true, traffic: true, cruise: 70, speed: 90, go: 1 },
    { id: "black", ...BLACK_CAR, x: 190, y: 131, oncoming: true, traffic: true, cruise: 70, speed: 90, go: 1 },
    {
      id: "red",
      ...RED_CAR,
      x: 215,
      y: 299,
      forbidden: [],
      shifts: [[225, 425, 355]],
      blinker: "right",
      go: 4.4,
      mark: "stop",
      label: { ka: "წითელი", en: "Red", ru: "Красный" },
      caption: {
        ka: "წითელი პირდაპირ მიდის, სხვა ზოლები კი თავისუფალია: მარცხენა უნდა დატოვოს.",
        en: "Red goes straight on and the other lanes are free, so it must leave the leftmost lane.",
        ru: "Красный едет прямо, а другие полосы свободны: левую он должен освободить.",
      },
    },
  ],
});
