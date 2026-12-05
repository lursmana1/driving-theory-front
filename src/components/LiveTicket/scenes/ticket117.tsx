import { crossroad } from "../crossroad";
import { BLACK_CAR, truck } from "../vehicles";

/**
 * Ticket 117, the junction of ticket 51: no signs, so the roads are equal. The black car and the truck from the right both go to the left
 * road; the truck comes from the car's right.
 */
export default crossroad({
  lanes: [80, 76],
  scale: 0.8,
  arms: {
    n: { centre: "dashed", crosswalk: true },
    e: { centre: "solid", crosswalk: true },
    s: { centre: "dashed" },
    w: { centre: "solid" },
  },
  buildings: [[670, 0, 336, 110]],
  grass: [
    [0, 0, 380, 150],
    [0, 390, 380, 152],
    [626, 390, 380, 152],
  ],
  trees: [
    [60, 60, 34],
    [170, 40],
    [300, 90],
    [624, 60, 24],
    [120, 450, 24],
    [290, 470, 22],
  ],
  vehicles: [
    {
      id: "truck",
      ...truck({ cab: "#f0a020" }),
      from: "e",
      to: "w",
      go: 0,
      label: { ka: "სატვირთო", en: "Truck", ru: "Грузовик" },
      caption: {
        ka: "გზები თანაბარია და სატვირთო მსუბუქს მარჯვნიდან უახლოვდება: პირველი გადის.",
        en: "The roads are equal and the truck comes from the car's right: it goes first.",
        ru: "Дороги равнозначные, и грузовик подъезжает к легковому справа: он едет первым.",
      },
    },
    {
      id: "car",
      ...BLACK_CAR,
      from: "s",
      to: "w",
      go: 3,
      label: { ka: "მსუბუქი", en: "Car", ru: "Легковой" },
      caption: {
        ka: "მსუბუქს მარჯვნივ სატვირთო ჰყავს, ამიტომ მას უთმობს და მერე გადის.",
        en: "The truck is on the car's right, so the car gives way and goes after it.",
        ru: "Справа от легкового грузовик, поэтому легковой уступает и едет после него.",
      },
    },
  ],
});
