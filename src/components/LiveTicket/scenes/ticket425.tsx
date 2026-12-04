import { KeeperHouse, LevelCrossing, RailCross, RailwaySign } from "../crossings";
import { treeRow } from "../placesC";
import { roadway } from "../roadway";
import { LIGHT_BLUE_CAR, RED_CAR } from "../vehicles";

/** Ticket 425, copied from its photo: the last sign before a level crossing (one stripe). The red car wants to overtake the blue one. */
export default roadway({
  lane: 70,
  oncoming: 1,
  ours: 1,
  centreY: 256,
  centre: "dashed",
  country: true,
  scale: 0.64,
  markings: <></>,
  trees: [...treeRow(60, 330, 560), ...treeRow(60, 850), ...treeRow(470, 250, 540), ...treeRow(470, 850)],
  objects: (
    <>
      <LevelCrossing tracks={[710, 784]} top={186} bottom={326} />
      <KeeperHouse x={560} y={50} />
      <RailwaySign x={130} y={94} stripes={1} />
      <RailwaySign x={130} y={464} stripes={1} />
      <RailCross x={625} y={430} lamps />
    </>
  ),
  vehicles: [
    {
      id: "blue",
      ...LIGHT_BLUE_CAR,
      x: 340,
      y: 291,
      speed: 140,
      go: 0,
      still: 0.8,
      mark: "go",
      label: { ka: "ლურჯი", en: "Blue", ru: "Синий" },
      caption: {
        ka: "ლურჯს პირდაპირ მოძრაობა არ ეკრძალება.",
        en: "The blue car may drive straight on.",
        ru: "Синему ехать прямо не запрещено.",
      },
    },
    {
      id: "red",
      ...RED_CAR,
      x: 180,
      y: 291,
      forbidden: [[200, 470, 221], [600, 870, 291]],
      go: 2.6,
      still: 3.2,
      mark: "stop",
      label: { ka: "წითელი", en: "Red", ru: "Красный" },
      caption: {
        ka: "რკინიგზის გადასასვლელზე და მის წინ 100 მეტრზე ახლოს გასწრება აკრძალულია.",
        en: "Overtaking is forbidden on a level crossing and less than 100 m before it.",
        ru: "На железнодорожном переезде и ближе 100 м перед ним обгон запрещён.",
      },
    },
  ],
});
