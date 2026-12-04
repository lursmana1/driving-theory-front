import { crossroad } from "../crossroad";
import { BUS, MOTORCYCLE, WHITE_CAR, truck } from "../vehicles";

/**
 * Ticket 73, copied from its photo: the traffic light is off, so the signs decide. The main road is one-way, left → right; we and the truck
 * have give-way signs.
 */
export default crossroad({
  lanes: [62, 66],
  scale: 0.7,
  arms: {
    n: { in: 2, out: 2, centre: "solid", crosswalk: true, sign: "giveWay" },
    e: { in: 0, out: 2, crosswalk: true },
    s: { in: 2, out: 2, centre: "double", stop: "line", sign: "giveWay", light: "off" },
    w: { in: 2, out: 0, sign: "main", light: "off" },
  },
  centreY: 200,
  main: ["w", "e"],
  oneWay: true,
  grass: [
    [0, 0, 330, 140],
  ],
  trees: [
    [60, 60, 34],
    [160, 40],
    [250, 80],
    [330, 40, 26],
    [690, 40, 28],
    [690, 130, 24],
    [800, 60, 32],
    [920, 50],
    [880, 430, 32],
  ],
  vehicles: [
    {
      id: "bus",
      ...BUS,
      from: "w",
      to: "n",
      go: 0,
      label: { ka: "ავტობუსი, მოტოციკლი", en: "Bus, motorcycle", ru: "Автобус, мотоцикл" },
      caption: {
        ka: "შუქნიშანი არ მუშაობს და ნიშნები წყვეტს: ჯერ მთავარ გზაზე მყოფნი გადიან.",
        en: "The traffic light is off, so the signs decide: the bus and the motorcycle on the main road go first.",
        ru: "Светофор не работает, поэтому решают знаки: первыми едут автобус и мотоцикл с главной дороги.",
      },
    },
    {
      id: "moto",
      ...MOTORCYCLE,
      from: "w",
      to: "e",
      lane: 2,
      toLane: 2,
      numberRight: true,
      go: 0,
    },
    {
      id: "car",
      ...WHITE_CAR,
      from: "s",
      to: "n",
      go: 2.4,
      label: { ka: "მსუბუქი, სატვირთო", en: "Car, truck", ru: "Легковой, грузовик" },
      caption: {
        ka: "ახლა მეორეხარისხოვანი გზის ჯერია. ორივე პირდაპირ მიდის, ამიტომ ერთად გადიან.",
        en: "The car and the truck are on the secondary road. Both go straight on, so they go together.",
        ru: "Легковой и грузовик на второстепенной дороге. Оба едут прямо, поэтому едут вместе.",
      },
    },
    {
      id: "truck",
      ...truck({ cab: "#2f6fc4", bed: "#d5dbe1", inside: "#aeb7c0", box: true }),
      from: "n",
      to: "s",
      lane: 2,
      toLane: 2,
      go: 2.4,
    },
  ],
});
