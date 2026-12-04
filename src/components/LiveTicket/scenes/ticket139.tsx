import { crossroad } from "../crossroad";
import { Officer } from "../people";
import { truck, WHITE_CAR } from "../vehicles";

/**
 * Ticket 139, copied from its photo: the officer faces right with his arm stretched out ahead. The truck on his left may go in any direction
 * (here a U-turn), the white car in front of him only to the right. The signs decide between them.
 */
export default crossroad({
  lanes: [60, 80],
  scale: 0.66,
  arms: {
    n: { in: 1, out: 2, centre: "solid", crosswalk: true, stop: "line", sign: "main" },
    e: { centre: "dashed", sign: "giveWay" },
    s: { in: 2, out: 2, centre: "double", stop: "line", sign: "main" },
    w: {},
  },
  main: ["n", "s"],
  buildings: [[720, 0, 286, 84]],
  trees: [
    [80, 90, 30],
    [220, 70, 32],
    [340, 30, 26],
    [670, 60, 26],
    [800, 130, 24],
    [920, 130, 24],
    [760, 430, 30],
    [890, 450, 28],
  ],
  surface: <Officer x={530} y={262} facing="e" scale={1} />,
  vehicles: [
    {
      id: "truck",
      ...truck({ cab: "#2f6fc4", bed: "#eef1f4", inside: "#c9d0d7", box: true }),
      from: "n",
      to: "n",
      toLane: 2,
      go: 0,
      label: { ka: "სატვირთო", en: "Truck", ru: "Грузовик" },
      caption: {
        ka: "მარეგულირებელი ორივეს უშვებს, ამიტომ ნიშნები წყვეტს: სატვირთო მთავარ გზაზეა.",
        en: "The officer lets both go, so the signs decide: the truck is on the main road.",
        ru: "Регулировщик пропускает обоих, поэтому решают знаки: грузовик на главной дороге.",
      },
    },
    {
      id: "car",
      ...WHITE_CAR,
      from: "e",
      ahead: -22,
      to: "n",
      go: 4.7,
      label: { ka: "მსუბუქი", en: "Car", ru: "Легковой" },
      caption: {
        ka: "მსუბუქის წინ „დაუთმე გზა“ დგას, ამიტომ სატვირთოს ატარებს და მერე უხვევს.",
        en: "The car has a give-way sign, so it lets the truck pass and then turns.",
        ru: "Перед легковым знак «Уступите дорогу», поэтому он пропускает грузовик.",
      },
    },
  ],
});
