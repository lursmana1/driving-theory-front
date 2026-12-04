import { crossroad } from "../crossroad";
import { GREEN_CAR, WHITE_CAR } from "../vehicles";

/**
 * Ticket 115, copied from its photo: both have green; the green car turns left across the white car's way.
 */
export default crossroad({
  lanes: [80, 76],
  scale: 0.8,
  arms: {
    n: { crosswalk: true, light: "green" },
    e: { crosswalk: true },
    s: { centre: "solid", crosswalk: true, stop: "line", light: "green" },
    w: { centre: "solid", crosswalk: true },
  },
  buildings: [
    [0, 0, 290, 106],
    [712, 0, 294, 106],
  ],
  trees: [
    [346, 36, 24],
    [664, 36, 24],
    [240, 450, 30],
    [800, 440, 30],
  ],
  vehicles: [
    {
      id: "white",
      ...WHITE_CAR,
      from: "n",
      to: "w",
      go: 0,
      label: { ka: "თეთრი", en: "White", ru: "Белый" },
      caption: {
        ka: "თეთრი მწვანეზე მარჯვნივ უხვევს, ამიტომ პირველი გადის.",
        en: "The white car turns right at green, so it goes first.",
        ru: "Белый поворачивает направо на зелёный, поэтому он первый.",
      },
    },
    {
      id: "green",
      ...GREEN_CAR,
      from: "s",
      to: "w",
      go: 2.4,
      label: { ka: "მწვანე", en: "Green", ru: "Зелёный" },
      caption: {
        ka: "მწვანე მარცხნივ უხვევს, ამიტომ შემხვედრს უთმობს.",
        en: "The green car turns left, so it gives way to oncoming traffic.",
        ru: "Зелёный поворачивает налево, поэтому уступает встречному.",
      },
    },
  ],
});
