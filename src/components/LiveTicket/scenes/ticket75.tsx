import { crossroad } from "../crossroad";
import { BUS, MOTORCYCLE, TRAM, WHITE_CAR } from "../vehicles";

/**
 * Ticket 75, copied from its photo: the traffic light is off and there are no priority signs, so the roads are equal. The cross road is one-way,
 * left → right. The tram goes first; our car is on the right of the bus and the motorcycle.
 */
export default crossroad({
  lanes: [62, 66],
  scale: 0.7,
  arms: {
    n: { in: 2, out: 2, centre: "solid", crosswalk: true },
    e: { in: 0, out: 2, crosswalk: true },
    s: { in: 2, out: 2, centre: "solid", crosswalk: true, stop: "line", light: "off" },
    w: { in: 2, out: 0, crosswalk: true, light: "off" },
  },
  centreY: 200,
  oneWay: true,
  buildings: [
    [0, 0, 300, 120],
    [740, 0, 266, 120],
  ],
  trees: [
    [340, 60, 24],
    [684, 50, 24],
  ],
  vehicles: [
    {
      id: "tram",
      ...TRAM,
      from: "n",
      to: "e",
      go: 0,
      label: { ka: "ტრამვაი", en: "Tram", ru: "Трамвай" },
      caption: {
        ka: "შუქნიშანი გამორთულია. თანაბარ გზებზე ტრამვაის უპირატესობა აქვს, ამიტომ პირველი გადის.",
        en: "The traffic light is off. On equal roads a tram has priority, so it goes first.",
        ru: "Светофор выключен. На равнозначных дорогах у трамвая преимущество, поэтому он первый.",
      },
    },
    {
      id: "car",
      ...WHITE_CAR,
      from: "s",
      to: "n",
      go: 2.4,
      label: { ka: "მსუბუქი", en: "Car", ru: "Легковой" },
      caption: {
        ka: "მსუბუქი ავტობუსისა და მოტოციკლის მარჯვნივაა, ამიტომ მათზე ადრე გადის.",
        en: "The car comes from the right of the bus and the motorcycle, so it goes before them.",
        ru: "Легковой приближается к автобусу и мотоциклу справа, поэтому едет раньше них.",
      },
    },
    {
      id: "bus",
      ...BUS,
      from: "w",
      to: "e",
      lane: 2,
      toLane: 2,
      numberRight: true,
      go: 4.8,
      label: { ka: "ავტობუსი, მოტოციკლი", en: "Bus, motorcycle", ru: "Автобус, мотоцикл" },
      caption: {
        ka: "ავტობუსსა და მოტოციკლს მარჯვნივ მსუბუქი ჰყავდათ, ამიტომ ბოლოს გადიან.",
        en: "The car was on the right of the bus and the motorcycle, so they go last.",
        ru: "Справа от автобуса и мотоцикла был легковой, поэтому они едут последними.",
      },
    },
    {
      id: "moto",
      ...MOTORCYCLE,
      from: "w",
      to: "n",
      toLane: 2,
      go: 4.8,
    },
  ],
});
