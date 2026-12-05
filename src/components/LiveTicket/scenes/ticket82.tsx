import { crossroad } from "../crossroad";
import { SERVICE_CAR } from "../placesI";
import { BUS, truck } from "../vehicles";

/**
 * Ticket 82, copied from its photo: the plate under our main-road sign shows the main road from us to the left, so our truck goes first. The
 * yellow beacon gives the service car no priority: it and the bus are on the secondary road, and the car is on the bus's right.
 */
export default crossroad({
  lanes: [76, 76],
  scale: 0.66,
  arms: {
    n: { sign: "giveWay" },
    e: { sign: "giveWay" },
    s: { crosswalk: true, sign: "main" },
    w: { crosswalk: true, sign: "main" },
  },
  main: ["s", "w"],
  plate: true,
  trees: [
    [60, 60, 32],
    [190, 70, 30],
    [320, 60, 30],
    [690, 60, 30],
    [820, 70, 30],
    [950, 60, 32],
    [120, 460, 30],
    [880, 460, 30],
  ],
  vehicles: [
    {
      id: "truck",
      ...truck({ cab: "#3c424b", bed: "#4b5058", inside: "#33373d" }),
      from: "s",
      to: "w",
      go: 0,
      label: { ka: "სატვირთო", en: "Truck", ru: "Грузовик" },
      caption: {
        ka: "სატვირთო მთავარ გზაზეა, ამიტომ პირველი გადის.",
        en: "The truck is on the main road, so it goes first.",
        ru: "Грузовик на главной дороге, поэтому едет первым.",
      },
    },
    {
      id: "service",
      ...SERVICE_CAR,
      from: "n",
      to: "w",
      go: 4,
      label: { ka: "ნარინჯისფერი", en: "Orange", ru: "Оранжевый" },
      caption: {
        ka: "ყვითელი შუქურა უპირატესობას არ იძლევა, ნარინჯისფერს კი მარჯვნივ არავინ ჰყავს.",
        en: "The yellow beacon gives no priority; nobody comes from the orange car's right.",
        ru: "Жёлтый маячок не даёт преимущества; справа от оранжевого никого нет.",
      },
    },
    {
      id: "bus",
      ...BUS,
      from: "e",
      to: "w",
      go: 6.8,
      label: { ka: "ავტობუსი", en: "Bus", ru: "Автобус" },
      caption: {
        ka: "ავტობუსი მეორეხარისხოვან გზაზეა და მარჯვნიდან მომავალ ნარინჯისფერსაც უთმობს.",
        en: "On the secondary road, the bus also gives way to the orange car on its right.",
        ru: "Автобус на второстепенной и уступает ещё и оранжевому справа.",
      },
    },
  ],
});
