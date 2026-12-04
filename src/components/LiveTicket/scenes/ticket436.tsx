import { KeeperHouse, LevelCrossing, RailCross, RailwaySign } from "../crossings";
import { Distance } from "../roadside";
import { roadway } from "../roadway";
import { BLUE_CAR, truck, WHITE_CAR } from "../vehicles";

/**
 * Ticket 436, copied from its photo: two lanes each way. The blue car wants to pass the white car and the truck
 * beside the plate with one stripe: the level crossing is less than 100 m away, so it may not.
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
    [50, 48, 28],
    [166, 58, 26],
    [272, 55, 27],
    [387, 56, 26],
    [507, 44, 26],
    [613, 51, 32],
    [60, 472, 35],
    [176, 466, 33],
  ],
  markings: <path d="M6 178H1006M6 302H1006" strokeDasharray="30 22" />,
  objects: (
    <>
      <LevelCrossing tracks={[740, 810]} top={116} bottom={364} />
      <KeeperHouse x={880} y={0} />
      <RailwaySign x={290} y={474} stripes={1} />
      <Distance from={345} to={688} y={424} text="< 100 m" />
      <RailCross x={645} y={505} lamps />
    </>
  ),
  vehicles: [
    {
      id: "blue",
      ...BLUE_CAR,
      x: 120,
      y: 333,
      follows: "white",
      closing: 30,
      forbidden: [[125, 349, 271], [438, 662, 333]],
      go: 0,
      still: 0.3,
      mark: "stop",
      label: { ka: "ლურჯი", en: "Blue", ru: "Синий" },
      caption: {
        ka: "რკინიგზის გადასასვლელამდე 100 მეტრიც არ რჩება, ამიტომ ლურჯს გასწრება ეკრძალება.",
        en: "The level crossing is less than 100 m away, so the blue car may not overtake.",
        ru: "До переезда осталось меньше 100 м, поэтому синему обгон запрещён.",
      },
    },
    {
      id: "white",
      ...WHITE_CAR,
      x: 250,
      y: 333,
      traffic: true,
      follows: "truck",
      closing: 20,
      go: 0,
    },
    {
      id: "truck",
      ...truck({ cab: "#2f6fe0", bed: "#5a5f66", inside: "#4b5056" }),
      x: 410,
      y: 333,
      traffic: true,
      cruise: 125,
      speed: 180,
      go: 3,
    },
  ],
});
