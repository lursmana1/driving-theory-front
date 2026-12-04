import { KeeperHouse, LevelCrossing, OpenBarrier, RailCross, RailwaySign } from "../crossings";
import { Distance } from "../roadside";
import { roadway } from "../roadway";
import { truck, VAN, WHITE_CAR } from "../vehicles";

/**
 * Ticket 274, copied from its photo: two lanes each way. The minibus and the white car are beside the plate with one
 * stripe, so the level crossing is less than 100 m away and overtaking is forbidden. A lamp is red, so
 * they stop before it.
 */
export default roadway({
  lane: 62,
  oncoming: 2,
  ours: 2,
  centreY: 240,
  centre: "double",
  country: true,
  scale: 0.66,
  trees: [
    [50, 45, 30],
    [157, 50, 33],
    [265, 40, 27],
    [369, 50, 34],
    [482, 39, 29],
    [602, 55, 31],
    [60, 494, 31],
    [179, 474, 30],
  ],
  markings: <path d="M6 178H1006M6 302H1006" strokeDasharray="30 22" />,
  objects: (
    <>
      <LevelCrossing tracks={[740, 810]} top={116} bottom={364} />
      <KeeperHouse x={890} y={0} />
      <OpenBarrier x={872} y={92} up />
      <OpenBarrier x={678} y={390} />
      <RailwaySign x={330} y={474} stripes={1} barrier />
      <Distance from={385} to={650} y={424} text="< 100 m" />
      <RailCross x={640} y={505} lamps lit="left" />
    </>
  ),
  vehicles: [
    {
      id: "white",
      ...WHITE_CAR,
      x: 190,
      y: 333,
      follows: "van",
      closing: 30,
      forbidden: [[195, 419, 271], [431, 655, 333]],
      go: 0,
      still: 0.3,
      mark: "stop",
      label: { ka: "თეთრი", en: "White", ru: "Белый" },
      caption: {
        ka: "რკინიგზის გადასასვლელამდე 100 მეტრზე ნაკლებია, ამიტომ გასწრება აკრძალულია.",
        en: "The level crossing is less than 100 m away, so overtaking is forbidden.",
        ru: "До железнодорожного переезда меньше 100 м, поэтому обгон запрещён.",
      },
    },
    {
      id: "van",
      ...VAN,
      x: 355,
      y: 333,
      traffic: true,
      cruise: 100,
      haltsAt: 618,
      go: 0,
    },
    {
      id: "truck",
      ...truck({ cab: "#2f6fe0", bed: "#5a5f66", inside: "#4b5056" }),
      x: 630,
      y: 147,
      oncoming: true,
      traffic: true,
      cruise: 140,
      speed: 140,
      go: 0,
    },
  ],
});
