import { crossroad } from "../crossroad";
import { MOTORCYCLE, RED_CAR, truck } from "../vehicles";

/**
 * Ticket 86, copied from its photo: the main road runs from us straight ahead (main-road sign at our corner). The motorcycle turns
 * left and gives way to the oncoming red car; the truck on the right is on the secondary road and gives way to both.
 */
export default crossroad({
  lanes: [80, 76],
  scale: 0.8,
  arms: {
    n: { centre: "dashed", sign: "main" },
    e: { centre: "dashed", crosswalk: true, sign: "giveWay" },
    s: { centre: "dashed", crosswalk: true, sign: "main" },
    w: { centre: "dashed", crosswalk: true, sign: "giveWay" },
  },
  main: ["s", "n"],
  buildings: [
    [0, 0, 300, 108],
    [706, 0, 300, 108],
  ],
  trees: [
    [120, 40, 30],
    [250, 60, 26],
    [790, 56, 30],
    [940, 44, 28],
  ],
  vehicles: [
    {
      id: "car",
      ...RED_CAR,
      from: "n",
      to: "w",
      go: 0,
      label: { ka: "მსუბუქი", en: "Car", ru: "Легковой" },
      caption: {
        ka: "მსუბუქი მთავარ გზაზეა და მარჯვნივ უხვევს, ამიტომ პირველი გადის.",
        en: "The car is on the main road and turns right, so it goes first.",
        ru: "Легковой на главной дороге и поворачивает направо, поэтому он первый.",
      },
    },
    {
      id: "moto",
      ...MOTORCYCLE,
      from: "s",
      to: "w",
      go: 2.4,
      label: { ka: "მოტოციკლი", en: "Motorcycle", ru: "Мотоцикл" },
      caption: {
        ka: "მოტოციკლი მარცხნივ უხვევს, ამიტომ მხოლოდ შემხვედრ მსუბუქს უთმობს.",
        en: "The motorcycle turns left, so it gives way only to the oncoming car.",
        ru: "Мотоцикл поворачивает налево, поэтому уступает только встречному легковому.",
      },
    },
    {
      id: "truck",
      ...truck({ cab: "#2f6fc4", bed: "#4b5058" }),
      from: "e",
      to: "w",
      go: 4.8,
      label: { ka: "სატვირთო", en: "Truck", ru: "Грузовик" },
      caption: {
        ka: "სატვირთო მეორეხარისხოვან გზაზეა, ამიტომ ორივეს უთმობს.",
        en: "The truck is on the secondary road, so it gives way to both.",
        ru: "Грузовик на второстепенной дороге, поэтому уступает обоим.",
      },
    },
  ],
});
