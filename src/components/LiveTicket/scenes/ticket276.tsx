import { GREEN_VAN } from "../lorries";
import { Motorway, TownSign, treeRow } from "../placesC";
import { MotorVehiclesSign } from "../roadside";
import { roadway } from "../roadway";
import { YELLOW_CAR } from "../vehicles";

/** Ticket 276, copied from its photo: two lanes of a divided road, both vehicles in the left one, the right one is free. */
export default roadway({
  lane: 84,
  oncoming: 0,
  ours: 2,
  centreY: 160,
  country: true,
  scale: 0.74,
  trees: treeRow(495, 420),
  surface: <Motorway top={160} bottom={328} shoulder={14} />,
  objects: (
    <>
      <TownSign x={150} y={440} names={["წინანდალი", "TSINANDALI"]} />
      <MotorVehiclesSign x={320} y={440} />
    </>
  ),
  vehicles: [
    {
      id: "green",
      ...GREEN_VAN,
      x: 400,
      y: 202,
      speed: 130,
      leaving: 130,
      shifts: [[440, 750, 286]],
      forbidden: [],
      blinker: "right",
      go: 0,
      mark: "stop",
      label: { ka: "მწვანე", en: "Green", ru: "Зелёный" },
      caption: {
        ka: "როცა მარჯვენა ზოლი თავისუფალია, მარცხენას დაკავება აკრძალულია.",
        en: "When the right lane is free, you may not stay in the left one.",
        ru: "Когда правая полоса свободна, занимать левую запрещено.",
      },
    },
    {
      id: "yellow",
      ...YELLOW_CAR,
      x: 170,
      y: 202,
      speed: 230,
      forbidden: [[200, 510, 286], [650, 960, 202]],
      go: 3.2,
      still: 4.2,
      mark: "stop",
      label: { ka: "ყვითელი", en: "Yellow", ru: "Жёлтый" },
      caption: {
        ka: "მარჯვნიდან გასწრება აკრძალულია: ყვითელი მარცხნიდან უსწრებს.",
        en: "Overtaking on the right is forbidden: the yellow car overtakes on the left.",
        ru: "Обгонять справа запрещено: жёлтый обгоняет слева.",
      },
    },
  ],
});
