import { crossroad } from "../crossroad";
import { BUS, GREY_CAR, MOTORCYCLE } from "../vehicles";

/**
 * Ticket 1634, copied from its photo: the motorcycle comes along the main road from the right; the bus and the grey car have give-way
 * signs. The grey car turns back, so it also gives way to the oncoming bus.
 */
export default crossroad({
  lanes: [80, 76],
  scale: 0.8,
  arms: {
    n: { centre: "solid", crosswalk: true, sign: "giveWay" },
    e: { crosswalk: true, sign: "main" },
    s: { centre: "solid", crosswalk: true, stop: "teeth", sign: "giveWay" },
    w: { crosswalk: true, sign: "main" },
  },
  main: ["e", "w"],
  buildings: [
    [0, 0, 290, 106],
    [712, 0, 294, 106],
    [860, 420, 146, 122],
  ],
  trees: [
    [140, 470, 40],
    [664, 36, 24],
  ],
  vehicles: [
    {
      id: "moto",
      ...MOTORCYCLE,
      from: "e",
      to: "w",
      go: 0,
      label: { ka: "მოტოციკლი", en: "Motorcycle", ru: "Мотоцикл" },
      caption: {
        ka: "მოტოციკლი მთავარ გზაზეა, ამიტომ ავტობუსიც და მსუბუქიც მას უთმობს.",
        en: "The motorcycle is on the main road, so both the bus and the car give way to it.",
        ru: "Мотоцикл на главной дороге, поэтому ему уступают и автобус, и легковой.",
      },
    },
    {
      id: "bus",
      ...BUS,
      from: "n",
      to: "s",
      go: 2.4,
      label: { ka: "ავტობუსი", en: "Bus", ru: "Автобус" },
      caption: {
        ka: "ავტობუსი პირდაპირ მიდის, მსუბუქი კი უკან ბრუნდება, ამიტომ ავტობუსი ადრე გადის.",
        en: "The bus goes straight on and the car turns back, so the bus goes earlier.",
        ru: "Автобус едет прямо, а легковой разворачивается, поэтому автобус едет раньше.",
      },
    },
    {
      id: "car",
      ...GREY_CAR,
      from: "s",
      to: "s",
      go: 5.0,
      label: { ka: "მსუბუქი", en: "Car", ru: "Легковой" },
      caption: {
        ka: "მსუბუქი უკან ბრუნდება, ამიტომ შემხვედრ ავტობუსს უთმობს და ბოლოს გადის.",
        en: "The car turns back, so it gives way to the oncoming bus and goes last.",
        ru: "Легковой разворачивается, поэтому уступает встречному автобусу и едет последним.",
      },
    },
  ],
});
