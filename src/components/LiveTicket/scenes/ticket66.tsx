import { crossroad } from "../crossroad";
import { RED_CAR, truck, VAN } from "../vehicles";

/**
 * Ticket 66, copied from its photo: the plate under our give-way sign shows the main road bending far side → right.
 * So the yellow minibus is on the main road; our truck and the red car (from the left) are equal between themselves.
 */
export default crossroad({
  lanes: [80, 76],
  scale: 0.8,
  arms: {
    n: { centre: "solid", crosswalk: true, sign: "main" },
    e: { crosswalk: true, sign: "main" },
    s: { centre: "solid", crosswalk: true, sign: "giveWay" },
    w: { crosswalk: true, sign: "giveWay" },
  },
  main: ["n", "e"],
  plate: true,
  buildings: [
    [0, 0, 290, 110],
    [700, 0, 306, 110],
  ],
  trees: [
    [344, 40, 24],
    [666, 36, 24],
    [280, 440, 22],
    [780, 440, 30],
  ],
  vehicles: [
    {
      id: "yellow",
      ...VAN,
      from: "n",
      to: "e",
      go: 0,
      label: { ka: "ყვითელი", en: "Yellow", ru: "Жёлтый" },
      caption: {
        ka: "მთავარი გზა აქ უხვევს. ყვითელი სწორედ მთავარ გზაზეა, ამიტომ პირველი გადის.",
        en: "The main road bends here. The yellow one is on it, so it goes first.",
        ru: "Главная дорога здесь поворачивает. Жёлтый едет по ней, поэтому он первый.",
      },
    },
    {
      id: "truck",
      ...truck({ cab: "#7b828a", bed: "#8a8f95", inside: "#4a4f55" }),
      from: "s",
      to: "n",
      go: 2.6,
      label: { ka: "სატვირთო", en: "Truck", ru: "Грузовик" },
      caption: {
        ka: "სატვირთო წითელს მარჯვნიდან უახლოვდება, ამიტომ მასზე ადრე გადის.",
        en: "The truck comes from the red car's right, so it goes before it.",
        ru: "Грузовик приближается к красному справа, поэтому едет раньше него.",
      },
    },
    {
      id: "red",
      ...RED_CAR,
      from: "w",
      to: "e",
      go: 5.2,
      label: { ka: "წითელი", en: "Red", ru: "Красный" },
      caption: {
        ka: "წითელს მარჯვნივ სატვირთო ჰყავდა, ამიტომ ბოლოს გადის.",
        en: "The truck was on the red car's right, so the red one goes last.",
        ru: "Справа от красного был грузовик, поэтому красный едет последним.",
      },
    },
  ],
});
