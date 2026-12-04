import { crossroad } from "../crossroad";
import { GREY_CAR, POLICE, SIDECAR } from "../vehicles";

/**
 * Ticket 1018, copied from its photo: we and the grey car have green, the police car has red but its beacon and siren are on.
 */
export default crossroad({
  lanes: [84, 76],
  scale: 0.8,
  arms: {
    n: { crosswalk: true, sign: "main", light: "green" },
    e: { centre: "solid", crosswalk: true, light: "red" },
    s: { centre: "solid", crosswalk: true, stop: "line", sign: "main", light: "green" },
    w: { crosswalk: true, sign: "giveWay", light: "red" },
  },
  buildings: [
    [0, 0, 290, 106],
    [712, 0, 294, 106],
  ],
  trees: [
    [200, 140, 24],
    [340, 30, 24],
    [666, 30, 24],
    [820, 140, 24],
  ],
  vehicles: [
    {
      id: "police",
      ...POLICE,
      from: "e",
      to: "w",
      go: 0,
      label: { ka: "პოლიცია", en: "Police", ru: "Полиция" },
      caption: {
        ka: "ციმციმა და ხმოვანი სიგნალი ჩართულია: პოლიციას ყველა უთმობს.",
        en: "The police car has its beacon and siren on: everyone gives way to it.",
        ru: "У полиции включены маячок и сирена: ей уступают все.",
      },
    },
    {
      id: "grey",
      ...GREY_CAR,
      from: "n",
      to: "s",
      go: 2.4,
      label: { ka: "რუხი", en: "Grey", ru: "Серый" },
      caption: {
        ka: "რუხი მწვანეზე პირდაპირ მიდის, მოტოციკლი კი მარცხნივ უხვევს. ამიტომ ჯერ რუხი გადის.",
        en: "The grey car goes straight on at green and the motorcycle turns left, so the grey car goes before it.",
        ru: "Серый едет прямо на зелёный, а мотоцикл поворачивает налево, поэтому сначала едет серый.",
      },
    },
    {
      id: "moto",
      ...SIDECAR,
      from: "s",
      to: "w",
      go: 4.8,
      label: { ka: "მოტოციკლი", en: "Motorcycle", ru: "Мотоцикл" },
      caption: {
        ka: "მოტოციკლი მარცხნივ უხვევს, ამიტომ შემხვედრს უთმობს და ბოლოს გადის.",
        en: "The motorcycle turns left, so it gives way to oncoming traffic and goes last.",
        ru: "Мотоцикл поворачивает налево, поэтому уступает встречному и едет последним.",
      },
    },
  ],
});
