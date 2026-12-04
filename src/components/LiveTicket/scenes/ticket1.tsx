import { crossroad } from "../crossroad";
import { BLUE_CAR, truck } from "../vehicles";

/**
 * Ticket 1, copied from its photo: no signs, so the roads are equal; the truck is on our right.
 */
export default crossroad({
  lanes: [80, 76],
  scale: 0.8,
  arms: {
    n: {},
    e: { crosswalk: true },
    s: { centre: "solid", crosswalk: true },
    w: { crosswalk: true },
  },
  buildings: [
    [0, 0, 290, 106],
    [712, 0, 294, 106],
  ],
  trees: [
    [346, 36, 24],
    [664, 36, 24],
    [240, 450, 30],
    [800, 440, 30],
  ],
  vehicles: [
    {
      id: "truck",
      ...truck({ cab: "#2fa84a", bed: "#59636e", inside: "#3f4851", box: true }),
      from: "e",
      to: "w",
      go: 0,
      label: { ka: "სატვირთო", en: "Truck", ru: "Грузовик" },
      caption: {
        ka: "სატვირთოს მარჯვნიდან არავინ უახლოვდება, ამიტომ პირველი გადის.",
        en: "Nobody comes from the truck's right, so it goes first.",
        ru: "Справа от грузовика никого нет, поэтому он едет первым.",
      },
    },
    {
      id: "car",
      ...BLUE_CAR,
      from: "s",
      to: "n",
      go: 2.4,
      label: { ka: "მსუბუქი", en: "Car", ru: "Легковой" },
      caption: {
        ka: "მსუბუქს მარჯვნივ სატვირთო ჰყავს, ამიტომ მას უთმობს.",
        en: "The truck is on the car's right, so the car gives way to it.",
        ru: "Справа от легкового грузовик, поэтому он ему уступает.",
      },
    },
  ],
});
