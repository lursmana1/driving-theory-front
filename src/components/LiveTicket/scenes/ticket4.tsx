import { crossroad } from "../crossroad";
import { BLUE_CAR, WHITE_CAR } from "../vehicles";

/**
 * Ticket 4, copied from its photo: both have green; the blue car turns left across our way.
 */
export default crossroad({
  lanes: [62, 76],
  scale: 0.74,
  arms: {
    n: { in: 2, out: 2, crosswalk: true, light: "green" },
    e: { crosswalk: true },
    s: { in: 2, out: 2, centre: "double", crosswalk: true, stop: "line", sign: "giveWay", light: "green" },
    w: {},
  },
  buildings: [
    [0, 0, 290, 106],
    [712, 0, 294, 106],
  ],
  trees: [
    [330, 40, 26],
    [680, 40, 28],
    [200, 440, 32],
    [860, 450, 30],
  ],
  vehicles: [
    {
      id: "white",
      ...WHITE_CAR,
      from: "s",
      to: "n",
      go: 0,
      label: { ka: "თეთრი", en: "White", ru: "Белый" },
      caption: {
        ka: "თეთრი მწვანეზე პირდაპირ მიდის, ამიტომ პირველი გადის.",
        en: "The white car goes straight on at green, so it goes first.",
        ru: "Белый едет прямо на зелёный, поэтому он первый.",
      },
    },
    {
      id: "blue",
      ...BLUE_CAR,
      from: "n",
      to: "e",
      go: 2.4,
      label: { ka: "ლურჯი", en: "Blue", ru: "Синий" },
      caption: {
        ka: "ლურჯსაც მწვანე უნთია, მაგრამ მარცხნივ უხვევს, ამიტომ შემხვედრს უთმობს.",
        en: "The blue car has green too, but it turns left, so it gives way to oncoming traffic.",
        ru: "У синего тоже зелёный, но он поворачивает налево, поэтому уступает встречному.",
      },
    },
  ],
});
