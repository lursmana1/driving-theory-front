import { crossroad } from "../crossroad";
import { Officer } from "../people";
import { BUS, MOTORCYCLE, RED_CAR } from "../vehicles";

/**
 * Ticket 33, copied from its photo: the officer faces right with his right arm forward. The bus comes from his left side, the motorcycle
 * and the red car from his chest side.
 */
export default crossroad({
  lanes: [52, 62],
  scale: 0.66,
  arms: {
    n: { in: 3, out: 2, centre: "double", dividers: "solid", stop: "line" },
    e: { in: 2, centre: "solid", crosswalk: true, stop: "line", sign: "main" },
    s: { in: 2, out: 3, centre: "double", crosswalk: true, stop: "line", sign: "giveWay", light: "red" },
    w: {},
  },
  buildings: [[690, 0, 316, 90]],
  trees: [
    [60, 80, 30],
    [180, 90, 30],
    [290, 60, 28],
    [830, 440, 34],
  ],
  surface: <Officer x={500} y={272} facing="e" />,
  vehicles: [
    {
      id: "bus",
      ...BUS,
      from: "n",
      to: "s",
      lane: 2,
      toLane: 2,
      go: 0,
      mark: "go",
      label: { ka: "ავტობუსი, მოტოციკლი", en: "Bus, motorcycle", ru: "Автобус, мотоцикл" },
      caption: {
        ka: "მარეგულირებლის მარცხნიდან ყველა მიმართულება ღიაა, მკერდიდან მხოლოდ მარჯვნივ.",
        en: "The bus, from the officer's left side, may go anywhere; the motorcycle, from his chest side, only right.",
        ru: "Слева от регулировщика открыто всё, а со стороны его груди можно только направо.",
      },
    },
    {
      id: "moto",
      ...MOTORCYCLE,
      from: "e",
      to: "n",
      lane: 2,
      toLane: 2,
      numberRight: true,
      go: 0.3,
    },
    {
      id: "car",
      ...RED_CAR,
      from: "e",
      to: "w",
      stays: true,
      go: 3.6,
      mark: "stop",
      label: { ka: "მსუბუქი", en: "Car", ru: "Легковой" },
      caption: {
        ka: "მსუბუქი მკერდის მხრიდან მოდის, იქიდან კი მხოლოდ მარჯვნივ მოხვევა შეიძლება.",
        en: "The car comes from his chest side, and from there you may only turn right.",
        ru: "Легковой едет со стороны груди, а оттуда можно только направо.",
      },
    },
  ],
});
