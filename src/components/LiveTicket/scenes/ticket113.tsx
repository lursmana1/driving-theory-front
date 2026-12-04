import { crossroad } from "../crossroad";
import { BLACK_CAR, BUS, truck } from "../vehicles";

/**
 * Ticket 113, copied from its photo: the main road runs left → right; we have a give-way sign and give way to both.
 */
export default crossroad({
  lanes: [80, 76],
  scale: 0.8,
  arms: {
    n: { sign: "giveWay" },
    e: { crosswalk: true, sign: "main" },
    s: { centre: "solid", crosswalk: true, stop: "teeth", sign: "giveWay" },
    w: { crosswalk: true, sign: "main" },
  },
  main: ["w", "e"],
  buildings: [
    [0, 0, 290, 106],
    [712, 0, 294, 106],
  ],
  trees: [
    [346, 36, 24],
    [664, 36, 24],
    [240, 450, 30],
    [800, 440, 30],
  ],
  vehicles: [
    {
      id: "bus",
      ...BUS,
      from: "w",
      to: "e",
      go: 0,
      label: { ka: "ავტობუსი", en: "Bus", ru: "Автобус" },
      caption: {
        ka: "ავტობუსი მთავარ გზაზე პირდაპირ მიდის, ამიტომ პირველი გადის.",
        en: "The bus goes straight on along the main road, so it goes first.",
        ru: "Автобус едет прямо по главной дороге, поэтому он первый.",
      },
    },
    {
      id: "truck",
      ...truck({}),
      from: "e",
      to: "s",
      go: 2.4,
      label: { ka: "სატვირთო", en: "Truck", ru: "Грузовик" },
      caption: {
        ka: "სატვირთოც მთავარ გზაზეა, მაგრამ მარცხნივ უხვევს, ამიტომ ავტობუსის შემდეგ გადის.",
        en: "The truck is on the main road too, but it turns left, so it goes after the bus.",
        ru: "Грузовик тоже на главной, но поворачивает налево, поэтому едет после автобуса.",
      },
    },
    {
      id: "car",
      ...BLACK_CAR,
      from: "s",
      to: "w",
      go: 4.8,
      label: { ka: "მსუბუქი", en: "Car", ru: "Легковой" },
      caption: {
        ka: "მსუბუქი მეორეხარისხოვან გზაზეა, ამიტომ ორივეს უთმობს.",
        en: "The car is on the secondary road, so it gives way to both.",
        ru: "Легковой на второстепенной дороге, поэтому уступает обоим.",
      },
    },
  ],
});
