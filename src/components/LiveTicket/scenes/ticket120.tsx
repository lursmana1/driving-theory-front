import { crossroad } from "../crossroad";
import { BLACK_CAR, GREEN_CAR, truck } from "../vehicles";

/**
 * Ticket 120, copied from its photo: the main road runs left → right; the green car goes straight on along it and gives way to no one.
 */
export default crossroad({
  lanes: [80, 76],
  scale: 0.8,
  arms: {
    n: { stop: "teeth", sign: "giveWay" },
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
      id: "green",
      ...GREEN_CAR,
      from: "w",
      to: "e",
      go: 0,
      label: { ka: "მწვანე", en: "Green", ru: "Зелёный" },
      caption: {
        ka: "მწვანე მთავარ გზაზე პირდაპირ მიდის, ამიტომ არავის უთმობს.",
        en: "The green car goes straight on along the main road, so it gives way to no one.",
        ru: "Зелёный едет прямо по главной дороге, поэтому никому не уступает.",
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
        ka: "სატვირთოც მთავარ გზაზეა, მაგრამ მარცხნივ უხვევს, ამიტომ მწვანის შემდეგ გადის.",
        en: "The truck is on the main road too, but it turns left, so it goes after the green car.",
        ru: "Грузовик тоже на главной, но поворачивает налево, поэтому едет после зелёного.",
      },
    },
    {
      id: "black",
      ...BLACK_CAR,
      from: "s",
      to: "w",
      go: 4.8,
      label: { ka: "შავი", en: "Black", ru: "Чёрный" },
      caption: {
        ka: "შავი მეორეხარისხოვან გზაზეა, ამიტომ ორივეს უთმობს.",
        en: "The black car is on the secondary road, so it gives way to both.",
        ru: "Чёрный на второстепенной дороге, поэтому уступает обоим.",
      },
    },
  ],
});
