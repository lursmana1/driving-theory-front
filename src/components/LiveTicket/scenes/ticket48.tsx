import { crossroad } from "../crossroad";
import { TRAM, WHITE_CAR, truck } from "../vehicles";

/**
 * Ticket 48, copied from its photo: the plate under our main-road sign shows the main road bending from us to the right. The white car is on it
 * with nobody on its right there; the tram is on the secondary road.
 */
export default crossroad({
  lanes: [84, 76],
  scale: 0.8,
  arms: {
    n: { sign: "giveWay" },
    e: { centre: "solid", crosswalk: true, sign: "main" },
    s: { crosswalk: true, sign: "main" },
    w: { sign: "giveWay" },
  },
  main: ["s", "e"],
  plate: true,
  buildings: [
    [700, 0, 306, 100],
  ],
  trees: [
    [346, 36, 24],
    [664, 36, 24],
    [240, 450, 30],
    [800, 440, 30],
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
        ka: "მსუბუქი მთავარ გზაზეა და ამ გზაზე მარჯვნივ არავინ ჰყავს: არავის უთმობს.",
        en: "The car is on the main road with nobody on its right there: it gives way to no one.",
        ru: "Легковой на главной, и справа на ней никого нет: он никому не уступает.",
      },
    },
    {
      id: "truck",
      ...truck({ bed: "#b9bfc6", inside: "#8b939c" }),
      from: "s",
      to: "n",
      go: 2.4,
      label: { ka: "სატვირთო", en: "Truck", ru: "Грузовик" },
      caption: {
        ka: "სატვირთოც მთავარ გზაზეა, მაგრამ მარჯვნივ მსუბუქი ჰყავდა, ამიტომ მის შემდეგ გადის.",
        en: "The truck is on the main road too, but the car was on its right, so it goes after it.",
        ru: "Грузовик тоже на главной, но справа был легковой, поэтому он едет после него.",
      },
    },
    {
      id: "tram",
      ...TRAM,
      from: "n",
      to: "s",
      go: 4.8,
      label: { ka: "ტრამვაი", en: "Tram", ru: "Трамвай" },
      caption: {
        ka: "ტრამვაი მეორეხარისხოვან გზაზეა, ამიტომ ბოლოს გადის.",
        en: "The tram is on the secondary road, so it goes last.",
        ru: "Трамвай на второстепенной дороге, поэтому едет последним.",
      },
    },
  ],
});
