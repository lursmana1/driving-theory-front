import { crossroad } from "../crossroad";
import { AMBULANCE, BUS, WHITE_CAR } from "../vehicles";

/**
 * Ticket 51, copied from its photo: no signs, so the roads are equal. The ambulance goes first only because of its
 * beacon and siren; then the car going straight on, then the bus turning left across its way.
 */
export default crossroad({
  lanes: [80, 76],
  scale: 0.8,
  arms: {
    n: { centre: "dashed", crosswalk: true },
    e: { centre: "solid", crosswalk: true },
    s: { centre: "dashed" },
    w: { centre: "solid" },
  },
  buildings: [[670, 0, 336, 110]],
  grass: [
    [0, 0, 380, 150],
    [0, 390, 380, 152],
    [626, 390, 380, 152],
  ],
  trees: [
    [60, 60, 34],
    [170, 40],
    [300, 90],
    [624, 60, 24],
    [120, 450, 24],
    [290, 470, 22],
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
      ...WHITE_CAR,
      from: "w",
      to: "e",
      go: 2.6,
      label: { ka: "მსუბუქი", en: "Car", ru: "Легковой" },
      caption: {
        ka: "მსუბუქი პირდაპირ მიდის, ავტობუსი კი მარცხნივ უხვევს. ამიტომ ჯერ მსუბუქი გადის.",
        en: "The car goes straight on and the bus turns left, so the car goes before it.",
        ru: "Легковой едет прямо, а автобус поворачивает налево, поэтому сначала едет легковой.",
      },
    },
    {
      id: "bus",
      ...BUS,
      from: "e",
      to: "s",
      go: 5.2,
      label: { ka: "ავტობუსი", en: "Bus", ru: "Автобус" },
      caption: {
        ka: "ავტობუსი მარცხნივ უხვევს, ამიტომ შემხვედრს უთმობს და ბოლოს გადის.",
        en: "The bus turns left, so it gives way to oncoming traffic and goes last.",
        ru: "Автобус поворачивает налево, поэтому уступает встречному и едет последним.",
      },
    },
  ],
});
