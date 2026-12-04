import { crossroad } from "../crossroad";
import { BLUE_CAR, TRAM } from "../vehicles";

/**
 * Ticket 105, copied from its photo: the tram has red with a green arrow to the right, so it gives way to the blue car turning back from the
 * right.
 */
export default crossroad({
  lanes: [62, 58],
  scale: 0.68,
  arms: {
    n: { centre: "solid", crosswalk: true },
    e: { in: 2, out: 2, centre: "solid", crosswalk: true, light: "green" },
    s: { in: 2, out: 2, stop: "line", light: "redRight" },
    w: { in: 2, out: 2, centre: "solid" },
  },
  buildings: [
    [0, 0, 330, 84],
    [680, 0, 326, 84],
  ],
  trees: [
    [60, 118, 24],
    [200, 118, 24],
    [840, 118, 24],
    [90, 470, 30],
  ],
  vehicles: [
    {
      id: "blue",
      ...BLUE_CAR,
      from: "e",
      to: "e",
      go: 0,
      label: { ka: "ლურჯი", en: "Blue", ru: "Синий" },
      caption: {
        ka: "ლურჯს მწვანე უნთია, ამიტომ ჯერ ის ბრუნდება უკან.",
        en: "The blue car has green, so it makes its U-turn first.",
        ru: "У синего зелёный, поэтому сначала разворачивается он.",
      },
    },
    {
      id: "tram",
      ...TRAM,
      from: "s",
      to: "e",
      go: 3.3,
      label: { ka: "ტრამვაი", en: "Tram", ru: "Трамвай" },
      caption: {
        ka: "ტრამვაის წითელთან ერთად მწვანე ისარი უნთია: ასე მოძრაობისას ტრამვაიც უთმობს.",
        en: "The tram has red with a green arrow: in this case even a tram must give way.",
        ru: "У трамвая красный и зелёная стрелка: при таком движении уступает и трамвай.",
      },
    },
  ],
});
