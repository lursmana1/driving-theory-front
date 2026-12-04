import { crossroad } from "../crossroad";
import { Officer } from "../people";
import { BLUE_CAR, RED_CAR, truck, VAN } from "../vehicles";

/**
 * Ticket 39, copied from its photo: the officer faces left with his right arm forward, so the traffic light doesn't count. The blue car and
 * the minibus come from his left side, the truck and the red car from his chest side.
 */
export default crossroad({
  lanes: [64, 64],
  scale: 0.7,
  arms: {
    n: { in: 2, out: 2 },
    e: { in: 2, out: 2, centre: "solid" },
    s: { in: 2, out: 2, centre: "solid", dividers: "solid", stop: "line", light: "red" },
    w: { in: 2, out: 2, centre: "solid" },
  },
  grass: [[690, 40, 316, 60]],
  trees: [
    [100, 60, 34],
    [260, 70, 30],
    [740, 70, 22],
    [860, 70, 22],
    [120, 470, 34],
  ],
  surface: <Officer x={450} y={168} facing="w" />,
  vehicles: [
    {
      id: "blue",
      ...BLUE_CAR,
      from: "s",
      to: "w",
      go: 0,
      mark: "go",
      label: { ka: "ლურჯი, ყვითელი", en: "Blue, yellow", ru: "Синий, жёлтый" },
      caption: {
        ka: "ორივე მარეგულირებლის მარცხენა გვერდიდან მოდის: ყველა მიმართულება ღიაა.",
        en: "Both come from the officer's left side, and from there every direction is open.",
        ru: "Оба едут со стороны левого бока регулировщика, а оттуда открыты все направления.",
      },
    },
    {
      id: "yellow",
      ...VAN,
      from: "s",
      to: "n",
      lane: 2,
      toLane: 2,
      numberRight: true,
      go: 0,
    },
    {
      id: "truck",
      ...truck({ cab: "#58b947", bed: "#2d3238", inside: "#22262b" }),
      from: "w",
      to: "e",
      lane: 2,
      toLane: 2,
      numberRight: true,
      stays: true,
      go: 3.2,
      mark: "stop",
      label: { ka: "სატვირთო, წითელი", en: "Truck, red", ru: "Грузовик, красный" },
      caption: {
        ka: "ორივე მკერდის მხრიდან მოდის, იქიდან კი მხოლოდ მარჯვნივ მოხვევა შეიძლება.",
        en: "Both come from his chest side, and from there you may only turn right.",
        ru: "Оба едут со стороны груди, а оттуда можно только направо.",
      },
    },
    {
      id: "red",
      ...RED_CAR,
      from: "w",
      to: "e",
      stays: true,
      go: 3.2,
    },
  ],
});
