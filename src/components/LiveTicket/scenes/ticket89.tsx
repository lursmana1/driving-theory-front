import { crossroad } from "../crossroad";
import { BUS, truck, WHITE_CAR } from "../vehicles";

/**
 * Ticket 89, copied from its photo: the main road runs right → left with four lanes, our road has four lanes too, the far
 * one has two.
 */
export default crossroad({
  lanes: [62, 58],
  scale: 0.68,
  arms: {
    n: { centre: "solid", crosswalk: true, sign: "giveWay" },
    e: { in: 2, out: 2, centre: "solid", crosswalk: true, sign: "main" },
    s: { in: 2, out: 2, centre: "solid", sign: "giveWay" },
    w: { in: 2, out: 2, centre: "solid", sign: "main" },
  },
  main: ["e", "w"],
  buildings: [
    [0, 0, 330, 84],
    [680, 0, 326, 84],
  ],
  trees: [
    [60, 118, 24],
    [200, 118, 24],
    [370, 24, 22],
    [620, 40, 24],
    [840, 118, 24],
    [90, 470, 30],
  ],
  vehicles: [
    {
      id: "bus",
      ...BUS,
      from: "e",
      to: "w",
      go: 0,
      label: { ka: "ავტობუსი", en: "Bus", ru: "Автобус" },
      caption: {
        ka: "ავტობუსი მთავარ გზაზეა, ამიტომ პირველი გადის.",
        en: "The bus is on the main road, so it goes first.",
        ru: "Автобус на главной дороге, поэтому едет первым.",
      },
    },
    {
      id: "truck",
      ...truck({ cab: "#d6343a", bed: "#c3c9d0", inside: "#9aa3ad", box: true }),
      from: "n",
      to: "s",
      go: 2.6,
      label: { ka: "სატვირთო", en: "Truck", ru: "Грузовик" },
      caption: {
        ka: "სატვირთო პირდაპირ მიდის, მსუბუქი კი მარცხნივ უხვევს. ამიტომ ჯერ სატვირთო გადის.",
        en: "The truck goes straight on and the car turns left, so the truck goes before it.",
        ru: "Грузовик едет прямо, а легковой поворачивает налево, поэтому сначала едет грузовик.",
      },
    },
    {
      id: "car",
      ...WHITE_CAR,
      from: "s",
      to: "w",
      go: 5.2,
      label: { ka: "მსუბუქი", en: "Car", ru: "Легковой" },
      caption: {
        ka: "მსუბუქი მარცხნივ უხვევს, ამიტომ შემხვედრს უთმობს და ბოლოს გადის.",
        en: "The car turns left, so it gives way to oncoming traffic and goes last.",
        ru: "Легковой поворачивает налево, поэтому уступает встречному и едет последним.",
      },
    },
  ],
});
