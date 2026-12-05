import { crossroad } from "../crossroad";
import { ORANGE_CAR } from "../placesI";
import { MOTORCYCLE, truck } from "../vehicles";

/**
 * Ticket 90, copied from its photo: no signs, so the roads are equal. Nobody is on the motorcycle's right; the orange car waits for it, and
 * the truck turning left waits for the car on its right.
 */
export default crossroad({
  lanes: [70, 72],
  scale: 0.72,
  arms: {
    n: { crosswalk: true },
    e: { crosswalk: true },
    s: { centre: "solid" },
    w: { crosswalk: true },
  },
  buildings: [
    [0, 0, 300, 90],
    [720, 0, 286, 90],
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
      from: "n",
      to: "s",
      go: 0,
      label: { ka: "მოტოციკლი", en: "Motorcycle", ru: "Мотоцикл" },
      caption: {
        ka: "მოტოციკლს მარჯვნიდან არავინ უახლოვდება, ამიტომ პირველი გადის.",
        en: "Nobody comes from the motorcycle's right, so it goes first.",
        ru: "Справа от мотоцикла никого нет, поэтому он едет первым.",
      },
    },
    {
      id: "car",
      ...ORANGE_CAR,
      from: "e",
      to: "w",
      go: 2.6,
      label: { ka: "მსუბუქი", en: "Car", ru: "Легковой" },
      caption: {
        ka: "მსუბუქი მარჯვნიდან მომავალ მოტოციკლს უთმობს, შემდეგ თვითონ გადის.",
        en: "The car gives way to the motorcycle on its right, then goes.",
        ru: "Легковой уступает мотоциклу справа, затем едет сам.",
      },
    },
    {
      id: "truck",
      ...truck({ cab: "#3c424b", bed: "#6b727a", inside: "#4b5058" }),
      from: "s",
      to: "w",
      go: 5.4,
      label: { ka: "სატვირთო", en: "Truck", ru: "Грузовик" },
      caption: {
        ka: "სატვირთო მარჯვნიდან მომავალ მსუბუქს უთმობს და ბოლოს გადის.",
        en: "The truck gives way to the car on its right and goes last.",
        ru: "Грузовик уступает легковому справа и едет последним.",
      },
    },
  ],
});
