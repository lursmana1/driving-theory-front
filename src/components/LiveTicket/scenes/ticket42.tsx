import { crossroad } from "../crossroad";
import { BLACK_CAR, BUS, MOTORCYCLE } from "../vehicles";

/**
 * Ticket 42, copied from its photo: the main road runs from us to the far side. We turn left and give way only to the bus; the motorcycle is
 * on the secondary road.
 */
export default crossroad({
  lanes: [62, 76],
  scale: 0.74,
  arms: {
    n: { in: 2, out: 2, sign: "main" },
    e: { crosswalk: true, sign: "giveWay" },
    s: { in: 2, out: 2, centre: "double", crosswalk: true, sign: "main" },
    w: { sign: "giveWay" },
  },
  main: ["n", "s"],
  buildings: [
    [0, 0, 290, 106],
    [712, 0, 294, 106],
  ],
  trees: [
    [330, 40, 26],
    [680, 40, 28],
    [200, 440, 32],
    [860, 450, 30],
  ],
  vehicles: [
    {
      id: "bus",
      ...BUS,
      from: "n",
      to: "s",
      go: 0,
      label: { ka: "ავტობუსი", en: "Bus", ru: "Автобус" },
      caption: {
        ka: "ავტობუსი მთავარ გზაზე პირდაპირ მიდის, ამიტომ პირველი გადის.",
        en: "The bus goes straight on along the main road, so it goes first.",
        ru: "Автобус едет прямо по главной дороге, поэтому он первый.",
      },
    },
    {
      id: "car",
      ...BLACK_CAR,
      from: "s",
      to: "w",
      go: 2.4,
      label: { ka: "მსუბუქი", en: "Car", ru: "Легковой" },
      caption: {
        ka: "მსუბუქიც მთავარ გზაზეა, მაგრამ მარცხნივ უხვევს, ამიტომ მხოლოდ ავტობუსს უთმობს.",
        en: "The car is on the main road too, but it turns left, so it gives way only to the bus.",
        ru: "Легковой тоже на главной, но поворачивает налево, поэтому уступает только автобусу.",
      },
    },
    {
      id: "moto",
      ...MOTORCYCLE,
      from: "e",
      to: "w",
      go: 4.8,
      label: { ka: "მოტოციკლი", en: "Motorcycle", ru: "Мотоцикл" },
      caption: {
        ka: "მოტოციკლი მეორეხარისხოვან გზაზეა, ამიტომ მთავარს უთმობს და ბოლოს გადის.",
        en: "The motorcycle is on the secondary road, so it gives way to the main one and goes last.",
        ru: "Мотоцикл на второстепенной дороге, поэтому уступает главной и едет последним.",
      },
    },
  ],
});
