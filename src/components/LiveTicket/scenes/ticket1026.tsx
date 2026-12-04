import { crossroad } from "../crossroad";
import { GREY_CAR, MOTORCYCLE, POLICE } from "../vehicles";

/**
 * Ticket 1026, copied from its photo: no priority signs, so the roads are equal. The police car goes first only because of its beacon and siren; then
 * the grey car is on the motorcycle's right.
 */
export default crossroad({
  lanes: [80, 76],
  scale: 0.8,
  arms: {
    n: { centre: "dashed", crosswalk: true },
    e: { centre: "solid", crosswalk: true },
    s: { centre: "solid", crosswalk: true },
    w: { centre: "solid", crosswalk: true },
  },
  buildings: [
    [0, 0, 300, 108],
    [690, 0, 316, 108],
    [830, 420, 176, 122],
  ],
  grass: [
    [300, 420, 80, 122],
  ],
  trees: [
    [346, 36, 24],
    [664, 36, 24],
    [860, 138, 24],
    [250, 480, 34],
  ],
  vehicles: [
    {
      id: "police",
      ...POLICE,
      from: "s",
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
      id: "car",
      ...GREY_CAR,
      from: "n",
      to: "s",
      go: 2.4,
      label: { ka: "მსუბუქი", en: "Car", ru: "Легковой" },
      caption: {
        ka: "მსუბუქი მოტოციკლს მარჯვნიდან უახლოვდება, ამიტომ მასზე ადრე გადის.",
        en: "The car comes from the motorcycle's right, so it goes before it.",
        ru: "Легковой приближается к мотоциклу справа, поэтому едет раньше него.",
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
        ka: "მოტოციკლს მარჯვნივ მსუბუქი ჰყავდა, ამიტომ ბოლოს გადის.",
        en: "The car was on the motorcycle's right, so the motorcycle goes last.",
        ru: "Справа от мотоцикла был легковой, поэтому мотоцикл едет последним.",
      },
    },
  ],
});
