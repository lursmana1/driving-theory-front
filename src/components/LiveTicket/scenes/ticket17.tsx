import { crossroad } from "../crossroad";
import { BLUE_CAR, POLICE, truck } from "../vehicles";

/**
 * Ticket 17, copied from its photo: the main road runs from us to the far side; the truck comes from the right, the
 * secondary road. The police car turns back inside the junction.
 */
export default crossroad({
  lanes: [88, 76],
  scale: 0.8,
  arms: {
    n: { centre: "dashed", crosswalk: true, sign: "main" },
    e: { centre: "solid", crosswalk: true, sign: "giveWay" },
    s: { centre: "dashed", sign: "main" },
    w: { crosswalk: true },
  },
  main: ["n", "s"],
  mainStep: 1,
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
      id: "police",
      ...POLICE,
      from: "n",
      to: "n",
      go: 0,
      label: { ka: "პოლიცია", en: "Police", ru: "Полиция" },
      caption: {
        ka: "ციმციმა და ხმოვანი სიგნალი ჩართულია: ოპერატიულ ავტომობილს ყველა უთმობს.",
        en: "The police car has its beacon and siren on: everyone gives way to it.",
        ru: "У полиции включены маячок и сирена: ей уступают все.",
      },
    },
    {
      id: "car",
      ...BLUE_CAR,
      from: "s",
      to: "n",
      go: 4.2,
      label: { ka: "მსუბუქი", en: "Car", ru: "Легковой" },
      caption: {
        ka: "ლურჯი ავტომობილი მთავარ გზაზეა, ამიტომ სატვირთოზე ადრე გადის.",
        en: "The blue car is on the main road, so it goes before the truck.",
        ru: "Синий автомобиль на главной дороге, поэтому едет раньше грузовика.",
      },
    },
    {
      id: "truck",
      ...truck({ cab: "#f0b323" }),
      from: "e",
      to: "s",
      go: 6.8,
      label: { ka: "სატვირთო", en: "Truck", ru: "Грузовик" },
      caption: {
        ka: "სატვირთო მეორეხარისხოვან გზაზეა და ბოლოს გადის.",
        en: "The truck is on the secondary road and goes last.",
        ru: "Грузовик на второстепенной дороге и едет последним.",
      },
    },
  ],
});
