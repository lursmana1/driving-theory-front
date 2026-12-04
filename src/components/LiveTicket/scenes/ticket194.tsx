import { crossroad } from "../crossroad";
import { Officer } from "../people";
import { WHITE_CAR } from "../vehicles";

/**
 * Ticket 194, copied from its photo: the officer faces left with his right arm forward, and we come from his left side, but we stand in the
 * right lane. The same car shows the directions.
 */
export default crossroad({
  lanes: [62, 78],
  scale: 0.72,
  arms: {
    n: { in: 2, out: 2, centre: "solid" },
    e: { crosswalk: true },
    s: { in: 2, out: 2, centre: "double", crosswalk: true, stop: "line", light: "red" },
    w: {},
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
  surface: <Officer x={450} y={180} facing="w" />,
  vehicles: [
    {
      id: "right",
      ...WHITE_CAR,
      copyOf: "right",
      from: "s",
      to: "e",
      lane: 2,
      go: 1.8,
      mark: "go",
      label: { ka: "მარჯვნივ", en: "Right", ru: "Направо" },
      caption: {
        ka: "მარეგულირებლის მარცხნიდან გზა ღიაა, მარჯვენა ზოლიდან კი მარჯვნივ შეგიძლია.",
        en: "From the officer's left side every direction is open; from the right lane you may turn right.",
        ru: "Со стороны левого бока регулировщика открыто всё, из правой полосы можно направо.",
      },
    },
    {
      id: "straight",
      ...WHITE_CAR,
      copyOf: "right",
      from: "s",
      to: "n",
      lane: 2,
      toLane: 2,
      go: 4.5,
      mark: "go",
      label: { ka: "პირდაპირ", en: "Straight on", ru: "Прямо" },
      caption: {
        ka: "მარჯვენა ზოლიდან პირდაპირაც შეგიძლია წახვიდე.",
        en: "From the right lane you may go straight on too.",
        ru: "Из правой полосы можно и прямо.",
      },
    },
    {
      id: "left",
      ...WHITE_CAR,
      copyOf: "right",
      from: "s",
      to: "w",
      lane: 2,
      numberRight: true,
      stays: true,
      go: 7.5,
      mark: "stop",
      label: { ka: "მარცხნივ, მობრუნება", en: "Left, U-turn", ru: "Налево, разворот" },
      caption: {
        ka: "მარცხნივ მოსახვევად და მოსაბრუნებლად მარცხენა ზოლში უნდა იდგე.",
        en: "To turn left or make a U-turn you must be in the left lane.",
        ru: "Для поворота налево и разворота нужно стоять в левой полосе.",
      },
    },
    {
      id: "back",
      ...WHITE_CAR,
      copyOf: "right",
      from: "s",
      to: "s",
      lane: 2,
      numberRight: true,
      stays: true,
      go: 7.5,
    },
  ],
});
