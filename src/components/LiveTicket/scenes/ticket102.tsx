import { crossroad } from "../crossroad";
import { MOTORCYCLE, RED_CAR, truck } from "../vehicles";

/**
 * Ticket 102, copied from its photo: we and the truck have green; the red car has red with a green arrow to the right, so it gives way to
 * everyone. The motorcycle turns back and gives way to the oncoming truck.
 */
export default crossroad({
  lanes: [90, 76],
  scale: 0.8,
  arms: {
    n: { centre: "solid", crosswalk: true, light: "green" },
    e: { crosswalk: true },
    s: { centre: "solid", crosswalk: true, stop: "line", sign: "giveWay", light: "green" },
    w: { crosswalk: true, light: "redRight" },
  },
  buildings: [
    [0, 0, 290, 108],
    [712, 0, 294, 108],
  ],
  trees: [
    [660, 36, 24],
    [780, 440, 30],
  ],
  vehicles: [
    {
      id: "truck",
      ...truck({ cab: "#8a9199", bed: "#6b727a" }),
      from: "n",
      to: "s",
      go: 0,
      label: { ka: "სატვირთო", en: "Truck", ru: "Грузовик" },
      caption: {
        ka: "სატვირთო მწვანეზე პირდაპირ მიდის, ამიტომ პირველი გადის.",
        en: "The truck goes straight on at green, so it goes first.",
        ru: "Грузовик едет прямо на зелёный, поэтому он первый.",
      },
    },
    {
      id: "moto",
      ...MOTORCYCLE,
      from: "s",
      to: "s",
      go: 2.4,
      label: { ka: "მოტოციკლი", en: "Motorcycle", ru: "Мотоцикл" },
      caption: {
        ka: "მოტოციკლიც მწვანეზე მიდის, მაგრამ უკან ბრუნდება, ამიტომ შემხვედრ სატვირთოს უთმობს.",
        en: "The motorcycle has green too, but it is making a U-turn, so it gives way to the oncoming truck.",
        ru: "У мотоцикла тоже зелёный, но он разворачивается, поэтому уступает встречному грузовику.",
      },
    },
    {
      id: "car",
      ...RED_CAR,
      from: "w",
      to: "s",
      go: 6.0,
      label: { ka: "მსუბუქი", en: "Car", ru: "Легковой" },
      caption: {
        ka: "მსუბუქს წითელთან ერთად მწვანე ისარი უნთია: ასე ყველას უთმობს და ბოლოს გადის.",
        en: "The car has red with a green arrow: it gives way to everyone and goes last.",
        ru: "У легкового красный и зелёная стрелка: он уступает всем и едет последним.",
      },
    },
  ],
});
