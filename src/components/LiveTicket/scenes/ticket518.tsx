import { crossroad } from "../crossroad";
import { BUS, RED_CAR } from "../vehicles";

/**
 * Ticket 518, copied from its photo: a T-junction. The red car leaves a living street (the blue crossed-out sign), the bus goes straight on.
 */
export default crossroad({
  lanes: [92, 80],
  scale: 0.8,
  arms: {
    n: { centre: "solid", crosswalk: true },
    s: { centre: "solid", crosswalk: true },
    w: { sign: "zoneEnd" },
  },
  buildings: [
    [0, 0, 330, 120],
    [740, 0, 266, 210],
    [740, 270, 266, 272],
  ],
  trees: [
    [60, 450, 26],
    [180, 480, 24],
    [650, 420, 24],
  ],
  vehicles: [
    {
      id: "bus",
      ...BUS,
      from: "n",
      to: "s",
      go: 0,
      label: { ka: "ავტობუსი", en: "Bus", ru: "Автобус" },
      caption: {
        ka: "მსუბუქი საცხოვრებელი ზონიდან გამოდის, ამიტომ ჯერ ავტობუსი გადის.",
        en: "The car is leaving a residential area, so the bus goes first.",
        ru: "Легковой выезжает из жилой зоны, поэтому сначала едет автобус.",
      },
    },
    {
      id: "car",
      ...RED_CAR,
      from: "w",
      to: "s",
      go: 3,
      label: { ka: "მსუბუქი", en: "Car", ru: "Легковой" },
      caption: {
        ka: "ნიშანი ზონის დასასრულს აღნიშნავს: ვინც აქედან გამოდის, ყველას უთმობს.",
        en: "The sign means the end of the zone: whoever leaves it gives way to everyone.",
        ru: "Знак означает конец зоны: кто из неё выезжает, уступает всем.",
      },
    },
  ],
});
