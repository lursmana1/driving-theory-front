import { crossroad } from "../crossroad";
import { Officer } from "../people";
import { RED_CAR, WHITE_CAR } from "../vehicles";

/**
 * Ticket 140, copied from its photo: the officer faces left with his right arm forward. We come from his left side, the red car from his
 * chest side.
 */
export default crossroad({
  lanes: [60, 80],
  scale: 0.72,
  arms: {
    n: { in: 2, out: 2, centre: "solid", crosswalk: true },
    e: {},
    s: { in: 2, out: 2, centre: "solid", dividers: "solid", crosswalk: true, stop: "line" },
    w: { crosswalk: true },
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
  surface: <Officer x={468} y={180} facing="w" />,
  vehicles: [
    {
      id: "white",
      ...WHITE_CAR,
      from: "s",
      to: "w",
      go: 0,
      mark: "go",
      label: { ka: "თეთრი", en: "White", ru: "Белый" },
      caption: {
        ka: "თეთრი მარეგულირებლის მარცხენა გვერდიდან მოდის: ყველა მიმართულება ღიაა.",
        en: "The white car comes from the officer's left side: it may go in any direction.",
        ru: "Белый едет со стороны левого бока регулировщика: ему можно в любом направлении.",
      },
    },
    {
      id: "red",
      ...RED_CAR,
      from: "w",
      to: "n",
      stays: true,
      go: 3.4,
      mark: "stop",
      label: { ka: "წითელი", en: "Red", ru: "Красный" },
      caption: {
        ka: "წითელი მკერდის მხრიდან მოდის, იქიდან კი მხოლოდ მარჯვნივ მოხვევა შეიძლება.",
        en: "The red car comes from his chest side, and from there you may only turn right.",
        ru: "Красный едет со стороны груди, а оттуда можно только направо.",
      },
    },
  ],
});
