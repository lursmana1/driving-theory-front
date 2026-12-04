import { crossroad } from "../crossroad";
import { BLUE_CAR, WHITE_CAR } from "../vehicles";

/**
 * Ticket 121, copied from its photo: a T-junction with no priority signs, so the roads are equal; the white car is on the blue car's right.
 */
export default crossroad({
  lanes: [80, 76],
  scale: 0.8,
  arms: {
    n: {},
    s: { centre: "dashed", crosswalk: true },
    w: { crosswalk: true },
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
      from: "w",
      to: "n",
      go: 0,
      label: { ka: "თეთრი", en: "White", ru: "Белый" },
      caption: {
        ka: "თეთრს მარჯვნიდან არავინ უახლოვდება, ამიტომ პირველი გადის.",
        en: "Nobody comes from the white car's right, so it goes first.",
        ru: "Справа от белого никого нет, поэтому он едет первым.",
      },
    },
    {
      id: "blue",
      ...BLUE_CAR,
      from: "n",
      to: "s",
      go: 2.4,
      label: { ka: "ლურჯი", en: "Blue", ru: "Синий" },
      caption: {
        ka: "ლურჯს მარჯვნივ თეთრი ჰყავს, ამიტომ მას უთმობს.",
        en: "The white car is on the blue car's right, so the blue car gives way to it.",
        ru: "Справа от синего белый, поэтому он ему уступает.",
      },
    },
  ],
});
