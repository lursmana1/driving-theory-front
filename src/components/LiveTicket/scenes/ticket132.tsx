import { crossroad } from "../crossroad";
import { RED_CAR, truck } from "../vehicles";

/**
 * Ticket 132, copied from its photo: a T-junction of equal roads with no signs. The truck from the left goes straight on, the red car
 * turns left in front of it; the car comes from the truck's right.
 */
export default crossroad({
  lanes: [72, 72],
  scale: 0.72,
  arms: {
    e: { centre: "dashed" },
    s: { centre: "solid" },
    w: { centre: "dashed" },
  },
  buildings: [
    [140, 0, 220, 70],
    [430, 0, 200, 60],
  ],
  grass: [
    [0, 330, 400, 212],
    [606, 330, 400, 212],
  ],
  trees: [
    [80, 120, 34],
    [220, 110, 30],
    [360, 120, 32],
    [500, 100, 34],
    [640, 110, 30],
    [780, 120, 34],
    [920, 110, 30],
  ],
  vehicles: [
    {
      id: "car",
      ...RED_CAR,
      from: "s",
      to: "w",
      go: 0,
      label: { ka: "მსუბუქი", en: "Car", ru: "Легковой" },
      caption: {
        ka: "გზები თანაბარია, მსუბუქი კი სატვირთოს მარჯვნიდან უახლოვდება: პირველი გადის.",
        en: "The roads are equal and the car comes from the truck's right: it goes first.",
        ru: "Дороги равнозначные, а легковой подъезжает к грузовику справа: он едет первым.",
      },
    },
    {
      id: "truck",
      ...truck({}),
      from: "w",
      to: "e",
      go: 2.8,
      label: { ka: "სატვირთო", en: "Truck", ru: "Грузовик" },
      caption: {
        ka: "სატვირთოს მარჯვნივ მსუბუქი ჰყავს, ამიტომ მას უთმობს და მერე გადის.",
        en: "The car is on the truck's right, so the truck gives way and goes after it.",
        ru: "Справа от грузовика легковой, поэтому грузовик уступает и едет после него.",
      },
    },
  ],
});
