import { crossroad } from "../crossroad";
import { GREY_CAR, MOPED, TRAM } from "../vehicles";

/**
 * Ticket 504, copied from its photo: the main road with the tram tracks runs right → left; we and the moped have give-way markings. All three
 * leave to the left.
 */
export default crossroad({
  lanes: [80, 76],
  scale: 0.8,
  arms: {
    n: { centre: "solid", crosswalk: true, stop: "teeth", sign: "giveWay" },
    e: {},
    s: { centre: "solid", crosswalk: true, stop: "teeth", sign: "giveWay" },
    w: {},
  },
  main: ["e", "w"],
  rails: [{ from: "w", to: "e" }],
  buildings: [
    [0, 0, 290, 108],
    [712, 0, 294, 108],
  ],
  grass: [
    [760, 440, 100, 60],
  ],
  trees: [
    [60, 150, 26],
    [930, 150, 28],
  ],
  vehicles: [
    {
      id: "tram",
      ...TRAM,
      from: "e",
      to: "w",
      go: 0,
      label: { ka: "ტრამვაი", en: "Tram", ru: "Трамвай" },
      caption: {
        ka: "ტრამვაი მთავარ გზაზეა, ამიტომ პირველი გადის.",
        en: "The tram is on the main road, so it goes first.",
        ru: "Трамвай на главной дороге, поэтому едет первым.",
      },
    },
    {
      id: "moped",
      ...MOPED,
      from: "n",
      to: "w",
      go: 2.4,
      label: { ka: "მოპედი", en: "Moped", ru: "Мопед" },
      caption: {
        ka: "მოპედი მარჯვნივ უხვევს, მსუბუქი კი მარცხნივ. ამიტომ ჯერ მოპედი გადის.",
        en: "The moped turns right and the car turns left, so the moped goes before it.",
        ru: "Мопед поворачивает направо, а легковой налево, поэтому сначала едет мопед.",
      },
    },
    {
      id: "car",
      ...GREY_CAR,
      from: "s",
      to: "w",
      go: 4.8,
      label: { ka: "მსუბუქი", en: "Car", ru: "Легковой" },
      caption: {
        ka: "მსუბუქი მარცხნივ უხვევს, ამიტომ შემხვედრს უთმობს და ბოლოს გადის.",
        en: "The car turns left, so it gives way to oncoming traffic and goes last.",
        ru: "Легковой поворачивает налево, поэтому уступает встречному и едет последним.",
      },
    },
  ],
});
