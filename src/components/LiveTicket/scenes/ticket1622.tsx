import { crossroad } from "../crossroad";
import { truck, VAN, WHITE_CAR } from "../vehicles";

/**
 * Ticket 1622, the junction of ticket 17 with other signs: the plate under our main-road sign shows the main road bending from us to the
 * right. The car comes along it from the right, the yellow van leaves it straight on, the truck comes from the secondary road.
 */
export default crossroad({
  lanes: [88, 76],
  scale: 0.8,
  arms: {
    n: { centre: "dashed", crosswalk: true, sign: "giveWay" },
    e: { centre: "solid", crosswalk: true, sign: "main" },
    s: { centre: "dashed", sign: "main" },
    w: { crosswalk: true, sign: "giveWay" },
  },
  main: ["s", "e"],
  plate: true,
  buildings: [
    [0, 0, 230, 120],
    [700, 420, 306, 122],
  ],
  grass: [[640, 0, 366, 130]],
  trees: [
    [330, 40],
    [690, 46, 32],
    [775, 60],
    [860, 40, 34],
    [945, 70],
    [330, 470],
  ],
  vehicles: [
    {
      id: "car",
      ...WHITE_CAR,
      from: "e",
      to: "s",
      go: 0,
      label: { ka: "მსუბუქი", en: "Car", ru: "Легковой" },
      caption: {
        ka: "მსუბუქი მთავარ გზაზეა და მარჯვნივ არავინ ჰყავს: პირველი გადის.",
        en: "The car is on the main road with nobody on its right: it goes first.",
        ru: "Легковой на главной дороге, и справа от него никого нет: он едет первым.",
      },
    },
    {
      id: "van",
      ...VAN,
      from: "s",
      to: "n",
      go: 2.8,
      label: { ka: "ყვითელი", en: "Yellow", ru: "Жёлтый" },
      caption: {
        ka: "ყვითელიც მთავარ გზაზეა, მაგრამ მარჯვნივ მსუბუქი ჰყავს: მას უთმობს.",
        en: "The yellow van is on the main road too, but the car is on its right: it gives way to it.",
        ru: "Жёлтый тоже на главной, но справа от него легковой: он ему уступает.",
      },
    },
    {
      id: "truck",
      ...truck({ cab: "#d6343a", bed: "#c22d33", inside: "#9f252a", box: true }),
      from: "n",
      to: "e",
      go: 5.4,
      label: { ka: "სატვირთო", en: "Truck", ru: "Грузовик" },
      caption: {
        ka: "სატვირთო მეორეხარისხოვან გზაზეა: მსუბუქს და ყვითელს უთმობს, ბოლოს გადის.",
        en: "The truck is on the secondary road: it gives way to the car and the yellow van, then goes last.",
        ru: "Грузовик на второстепенной: уступает легковому и жёлтому, едет последним.",
      },
    },
  ],
});
