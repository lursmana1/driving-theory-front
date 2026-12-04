import { crossroad } from "../crossroad";
import { Officer } from "../people";
import { AMBULANCE, BLUE_CAR, RED_CAR, truck } from "../vehicles";

/**
 * Ticket 35, copied from its photo: the officer faces right with his right arm forward. The truck and the red car come from his left side,
 * the ambulance (beacon and siren on) and the blue car from his chest side.
 */
export default crossroad({
  lanes: [60, 66],
  scale: 0.68,
  arms: {
    n: { in: 2, out: 2, centre: "solid", crosswalk: true, stop: "line" },
    e: { in: 2, out: 2, centre: "solid", crosswalk: true, stop: "line" },
    s: { in: 2, out: 2, centre: "solid", crosswalk: true, stop: "teeth", sign: "giveWay" },
    w: {},
  },
  buildings: [[690, 0, 316, 76]],
  trees: [
    [60, 70, 30],
    [180, 80, 30],
    [300, 50, 28],
    [880, 470, 28],
  ],
  surface: <Officer x={572} y={246} facing="e" />,
  vehicles: [
    {
      id: "truck",
      ...truck({ cab: "#f0a81e" }),
      from: "n",
      to: "s",
      lane: 2,
      toLane: 2,
      numberRight: true,
      go: 0,
      mark: "go",
      label: { ka: "სატვირთო, წითელი", en: "Truck, red", ru: "Грузовик, красный" },
      caption: {
        ka: "ორივე მარეგულირებლის მარცხენა გვერდიდან მოდის: ყველა მიმართულება ღიაა.",
        en: "Both come from the officer's left side, and from there every direction is open.",
        ru: "Оба едут со стороны левого бока регулировщика, а оттуда открыты все направления.",
      },
    },
    {
      id: "red",
      ...RED_CAR,
      from: "n",
      to: "e",
      go: 0,
    },
    {
      id: "ambulance",
      ...AMBULANCE,
      from: "e",
      to: "s",
      stays: true,
      go: 3.4,
      mark: "stop",
      label: { ka: "სასწრაფო, ლურჯი", en: "Ambulance, blue", ru: "Скорая, синий" },
      caption: {
        ka: "მკერდის მხრიდან მხოლოდ მარჯვნივ შეიძლება, თუნდაც ციმციმა ჩართული იყოს.",
        en: "From his chest side you may only turn right, even with the beacon on.",
        ru: "Со стороны груди можно только направо, даже с включённым маячком.",
      },
    },
    {
      id: "blue",
      ...BLUE_CAR,
      from: "e",
      to: "w",
      lane: 2,
      toLane: 2,
      numberRight: true,
      stays: true,
      go: 3.4,
    },
  ],
});
