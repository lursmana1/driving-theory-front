import { crossroad } from "../crossroad";
import { Officer } from "../people";
import { BLUE_CAR, WHITE_CAR } from "../vehicles";

/**
 * Ticket 205, copied from its photo: the officer faces us with both arms out. The blue car comes from his right side, we from his chest
 * side.
 */
export default crossroad({
  lanes: [84, 78],
  scale: 0.78,
  arms: {
    n: { centre: "dashed" },
    s: { centre: "dashed", crosswalk: true },
    w: { crosswalk: true },
  },
  grass: [[0, 400, 330, 142]],
  trees: [
    [60, 70, 34],
    [170, 90, 32],
    [290, 60, 32],
    [680, 80, 30],
    [690, 230, 32],
    [680, 400, 30],
    [830, 150, 34],
    [820, 340, 34],
  ],
  surface: <Officer x={505} y={252} facing="s" arms="out" />,
  vehicles: [
    {
      id: "blue",
      ...BLUE_CAR,
      from: "w",
      to: "s",
      go: 0,
      mark: "go",
      label: { ka: "ლურჯი", en: "Blue", ru: "Синий" },
      caption: {
        ka: "ლურჯი მარეგულირებლის მარჯვენა გვერდიდან მოდის: შეუძლია პირდაპირ და მარჯვნივ.",
        en: "The blue car comes from the officer's right side: it may go straight on and right.",
        ru: "Синий едет со стороны правого бока регулировщика: ему можно прямо и направо.",
      },
    },
    {
      id: "white",
      ...WHITE_CAR,
      from: "s",
      to: "n",
      stays: true,
      go: 3,
      mark: "stop",
      label: { ka: "თეთრი", en: "White", ru: "Белый" },
      caption: {
        ka: "თეთრი მკერდის მხრიდან მოდის და ხელების ხაზს კვეთს, ამიტომ უნდა გაჩერდეს.",
        en: "White comes from his chest side and would cross the line of his arms, so it stops.",
        ru: "Белый едет со стороны груди и пересекает линию рук, поэтому должен остановиться.",
      },
    },
  ],
});
