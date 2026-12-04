import { crossroad } from "../crossroad";
import { AMBULANCE, RED_CAR, truck } from "../vehicles";

/**
 * Ticket 5, copied from its photo: the plate under our give-way sign shows the main road bending far side → left. So the red car
 * is on the main road; the ambulance and the truck are not. All three leave to the left. The ambulance goes first only
 * because of its beacon and siren.
 */
export default crossroad({
  lanes: [80, 76],
  scale: 0.8,
  arms: {
    n: { centre: "solid", sign: "main" },
    e: { centre: "solid", crosswalk: true, sign: "giveWay" },
    s: { centre: "solid", crosswalk: true, sign: "giveWay" },
    w: { centre: "solid", crosswalk: true, sign: "main" },
  },
  main: ["n", "w"],
  mainStep: 1,
  plate: true,
  buildings: [
    [0, 0, 290, 106],
    [712, 0, 294, 106],
  ],
  grass: [
    [0, 430, 290, 112],
  ],
  trees: [
    [346, 40, 24],
    [664, 36, 26],
    [60, 490],
    [190, 500, 24],
  ],
  vehicles: [
    {
      id: "amb",
      ...AMBULANCE,
      from: "s",
      to: "w",
      go: 0,
      label: { ka: "სასწრაფო", en: "Ambulance", ru: "Скорая" },
      caption: {
        ka: "ციმციმა და ხმოვანი სიგნალი ჩართულია: სასწრაფოს ყველა უთმობს.",
        en: "The ambulance has its beacon and siren on: everyone gives way to it.",
        ru: "У скорой включены маячок и сирена: ей уступают все.",
      },
    },
    {
      id: "car",
      ...RED_CAR,
      from: "n",
      to: "w",
      go: 2.4,
      label: { ka: "მსუბუქი", en: "Car", ru: "Легковой" },
      caption: {
        ka: "წითელი ავტომობილი მთავარ გზაზეა, ამიტომ სატვირთოზე ადრე გადის.",
        en: "The red car is on the main road, so it goes before the truck.",
        ru: "Красный автомобиль на главной дороге, поэтому едет раньше грузовика.",
      },
    },
    {
      id: "truck",
      ...truck({}),
      from: "e",
      to: "w",
      go: 4.8,
      label: { ka: "სატვირთო", en: "Truck", ru: "Грузовик" },
      caption: {
        ka: "სატვირთო მეორეხარისხოვან გზაზეა და ბოლოს გადის.",
        en: "The truck is on the secondary road and goes last.",
        ru: "Грузовик на второстепенной дороге и едет последним.",
      },
    },
  ],
});
