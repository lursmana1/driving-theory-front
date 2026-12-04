import { crossroad } from "../crossroad";
import { BLUE_CAR, MOTORCYCLE, TRAM } from "../vehicles";

/**
 * Ticket 108, copied from its photo: we have green, the tram and the motorcycle from the left have red with a green
 * arrow to the right. So the tram gives way to our car, which makes a U-turn. All three leave towards us.
 */
export default crossroad({
  lanes: [62, 58],
  scale: 0.68,
  arms: {
    n: { centre: "solid", crosswalk: true },
    e: { in: 2, out: 2, centre: "solid", crosswalk: true },
    s: { in: 2, out: 2, stop: "line", light: "greenLeft" },
    w: { in: 2, out: 2, centre: "solid", light: "redRight" },
  },
  buildings: [
    [0, 0, 330, 84],
    [680, 0, 326, 84],
  ],
  trees: [
    [60, 118, 24],
    [200, 118, 24],
    [840, 118, 24],
    [90, 490, 30],
  ],
  vehicles: [
    {
      id: "car",
      ...BLUE_CAR,
      from: "s",
      to: "s",
      toLane: 2,
      go: 0,
      label: { ka: "მსუბუქი", en: "Car", ru: "Легковой" },
      caption: {
        ka: "მსუბუქს მწვანე უნთია, ამიტომ პირველი გადის: ის უკან ბრუნდება.",
        en: "The car has green, so it goes first: it makes a U-turn.",
        ru: "У легкового зелёный, поэтому он едет первым: он разворачивается.",
      },
    },
    {
      id: "tram",
      ...TRAM,
      from: "w",
      to: "s",
      go: 4.6,
      label: { ka: "ტრამვაი", en: "Tram", ru: "Трамвай" },
      caption: {
        ka: "ტრამვაის წითელთან ერთად მწვანე ისარი უნთია: ასე მოძრაობისას ტრამვაიც უთმობს.",
        en: "The tram has red with a green arrow: in this case even a tram must give way.",
        ru: "У трамвая красный и зелёная стрелка: при таком движении уступает и трамвай.",
      },
    },
    {
      id: "moto",
      ...MOTORCYCLE,
      from: "w",
      to: "s",
      lane: 2,
      toLane: 2,
      numberRight: true,
      go: 7,
      label: { ka: "მოტოციკლი", en: "Motorcycle", ru: "Мотоцикл" },
      caption: {
        ka: "მოტოციკლს იგივე სიგნალი აქვს, მაგრამ ტრამვაის უთმობს და ბოლოს გადის.",
        en: "The motorcycle has the same signal, but it gives way to the tram and goes last.",
        ru: "У мотоцикла тот же сигнал, но он уступает трамваю и едет последним.",
      },
    },
  ],
});
