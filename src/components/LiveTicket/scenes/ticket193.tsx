import { crossroad } from "../crossroad";
import { Officer } from "../people";
import { BLUE_CAR } from "../vehicles";

/**
 * Ticket 193, copied from its photo: the officer faces left with his right arm forward, so from our side every direction is open. But the car
 * stands in the left lane, and a right turn is made from the right one.
 */
export default crossroad({
  lanes: [66, 80],
  scale: 0.74,
  arms: {
    n: { crosswalk: true },
    e: { crosswalk: true },
    s: { in: 2, out: 2, centre: "solid", dividers: "solid", crosswalk: true, stop: "line" },
    w: { centre: "solid", crosswalk: true },
  },
  buildings: [
    [0, 0, 270, 84],
    [740, 0, 266, 84],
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
  surface: <Officer x={455} y={236} facing="w" />,
  vehicles: [
    {
      id: "car",
      ...BLUE_CAR,
      from: "s",
      to: "e",
      stays: true,
      go: 0,
      mark: "stop",
      label: { ka: "მარჯვნივ", en: "Right", ru: "Направо" },
      caption: {
        ka: "მარჯვნივ მოსახვევად მარჯვენა ზოლში უნდა იდგეს, მსუბუქი კი მარცხენაშია.",
        en: "To turn right you must be in the right lane, and the car is in the left one.",
        ru: "Для поворота направо нужно стоять в правой полосе, а легковой стоит в левой.",
      },
    },
  ],
});
