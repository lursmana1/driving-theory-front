import { crossroad } from "../crossroad";
import { BLACK_CAR, MOTORCYCLE, truck } from "../vehicles";

/**
 * Ticket 71, copied from its photo: the plate under our give-way sign shows the main road from the left to the far side. The motorcycle
 * drives along it; we and the oncoming truck are on the secondary road and both go straight on, so we go together.
 */
export default crossroad({
  lanes: [64, 70],
  scale: 0.72,
  arms: {
    n: { crosswalk: true, sign: "main" },
    e: { crosswalk: true, sign: "giveWay" },
    s: { centre: "dashed", sign: "giveWay" },
    w: { centre: "dashed", sign: "main" },
  },
  main: ["w", "n"],
  plate: true,
  buildings: [
    [0, 0, 300, 100],
    [720, 0, 286, 100],
  ],
  trees: [
    [340, 40, 24],
    [680, 40, 24],
    [120, 450, 30],
    [880, 450, 30],
  ],
  vehicles: [
    {
      id: "moto",
      ...MOTORCYCLE,
      from: "w",
      to: "n",
      go: 0,
      label: { ka: "მოტოციკლი", en: "Motorcycle", ru: "Мотоцикл" },
      caption: {
        ka: "მოტოციკლი მთავარ გზაზეა, ამიტომ პირველი გადის.",
        en: "The motorcycle is on the main road, so it goes first.",
        ru: "Мотоцикл на главной дороге, поэтому едет первым.",
      },
    },
    {
      id: "car",
      ...BLACK_CAR,
      from: "s",
      to: "n",
      go: 2.6,
      label: { ka: "მსუბუქი, სატვირთო", en: "Car, truck", ru: "Легковой, грузовик" },
      caption: {
        ka: "მსუბუქი და სატვირთო პირდაპირ მიდიან, მათი გზები არ იკვეთება: ერთად გადიან.",
        en: "The car and the truck go straight on without crossing paths: they go together.",
        ru: "Легковой и грузовик едут прямо, их пути не пересекаются: едут вместе.",
      },
    },
    {
      id: "truck",
      ...truck({ cab: "#d6343a", bed: "#4b5058", inside: "#33373d", box: true }),
      from: "n",
      to: "s",
      go: 2.6,
    },
  ],
});
