import { crossroad } from "../crossroad";
import { Officer } from "../people";
import { VAN, WHITE_CAR } from "../vehicles";

/**
 * Ticket 196, copied from its photo: the officer faces right with his right arm forward, and both cars come from his left side.
 */
export default crossroad({
  lanes: [64, 80],
  scale: 0.72,
  arms: {
    n: { in: 2, out: 2, centre: "solid", crosswalk: true, stop: "line" },
    e: { centre: "solid", crosswalk: true },
    s: { in: 2, out: 2, centre: "solid", crosswalk: true, stop: "line" },
    w: { crosswalk: true },
  },
  grass: [
    [0, 0, 330, 140],
    [690, 0, 316, 140],
  ],
  trees: [
    [80, 120, 24],
    [200, 120, 24],
    [320, 40, 24],
    [690, 40, 24],
    [800, 120, 24],
    [920, 120, 24],
    [120, 440, 30],
    [880, 440, 30],
  ],
  surface: <Officer x={578} y={236} facing="e" />,
  vehicles: [
    {
      id: "yellow",
      ...VAN,
      from: "n",
      to: "e",
      go: 0,
      mark: "go",
      label: { ka: "ყვითელი, თეთრი", en: "Yellow, white", ru: "Жёлтый, белый" },
      caption: {
        ka: "ორივე მარეგულირებლის მარცხენა გვერდიდან მოდის: ყველა მიმართულება ღიაა.",
        en: "Both come from the officer's left side, and from there every direction is open.",
        ru: "Оба едут со стороны левого бока регулировщика, а оттуда открыты все направления.",
      },
    },
    {
      id: "white",
      ...WHITE_CAR,
      from: "n",
      to: "w",
      lane: 2,
      numberRight: true,
      go: 0,
    },
  ],
});
