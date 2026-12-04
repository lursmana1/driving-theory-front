import { crossroad } from "../crossroad";
import { GREEN_CAR, RED_CAR, truck } from "../vehicles";

/**
 * Ticket 78, copied from its photo: the plate under our give-way sign shows the main road bending far side → right.
 * So only the blue truck is on the main road; the green car (us) and the red car are equal between themselves.
 */
export default crossroad({
  lanes: [80, 76],
  scale: 0.8,
  arms: {
    n: { centre: "dashed", crosswalk: true, sign: "main" },
    e: { centre: "solid", crosswalk: true, sign: "main" },
    s: { centre: "solid", stop: "teeth", crosswalk: true, sign: "giveWay" },
    w: { centre: "solid", stop: "teeth", crosswalk: true, sign: "giveWay" },
  },
  main: ["n", "e"],
  plate: true,
  buildings: [
    [0, 0, 300, 108],
    [690, 0, 316, 108],
    [830, 420, 176, 122],
  ],
  grass: [[300, 420, 80, 122]],
  trees: [
    [346, 36, 24],
    [664, 36, 24],
    [860, 138, 24],
  ],
  vehicles: [
    {
      id: "truck",
      ...truck({ cab: "#2f6fc4" }),
      from: "n",
      to: "s",
      go: 0,
      label: { ka: "სატვირთო", en: "Truck", ru: "Грузовик" },
      caption: {
        ka: "მთავარი გზა აქ უხვევს. სატვირთო სწორედ მთავარი გზიდან მოდის, ამიტომ პირველი გადის.",
        en: "The main road bends here. The truck comes from it, so it goes first.",
        ru: "Главная дорога здесь поворачивает. Грузовик едет с неё, поэтому он первый.",
      },
    },
    {
      id: "green",
      ...GREEN_CAR,
      from: "s",
      to: "w",
      go: 2.6,
      label: { ka: "მწვანე", en: "Green", ru: "Зелёный" },
      caption: {
        ka: "მწვანე წითელს მარჯვნიდან უახლოვდება, ამიტომ მასზე ადრე გადის.",
        en: "The green car comes from the red car's right, so it goes before it.",
        ru: "Зелёный приближается к красному справа, поэтому едет раньше него.",
      },
    },
    {
      id: "red",
      ...RED_CAR,
      from: "w",
      to: "n",
      go: 5.2,
      label: { ka: "წითელი", en: "Red", ru: "Красный" },
      caption: {
        ka: "წითელს მარჯვნივ მწვანე ჰყავდა, ამიტომ ბოლოს გადის.",
        en: "The green car was on the red car's right, so the red one goes last.",
        ru: "Справа от красного был зелёный, поэтому красный едет последним.",
      },
    },
  ],
});
