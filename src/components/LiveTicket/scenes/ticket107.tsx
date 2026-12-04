import { crossroad } from "../crossroad";
import { BLUE_CAR, TRAM } from "../vehicles";

/**
 * Ticket 107, copied from its photo: the tram has red with a green arrow to the left, we have green, so the tram gives way to us.
 */
export default crossroad({
  lanes: [62, 76],
  scale: 0.74,
  arms: {
    n: { in: 2, out: 2, light: "redLeft" },
    e: { crosswalk: true },
    s: { in: 2, out: 2, crosswalk: true, stop: "line", light: "green" },
    w: {},
  },
  rails: [{ from: "n", to: "s" }, { from: "s", to: "n" }],
  buildings: [
    [712, 0, 294, 100],
  ],
  trees: [
    [330, 40, 26],
    [680, 40, 28],
    [200, 440, 32],
    [860, 450, 30],
  ],
  vehicles: [
    {
      id: "blue",
      ...BLUE_CAR,
      from: "s",
      to: "n",
      lane: 2,
      toLane: 2,
      go: 0,
      label: { ka: "ლურჯი", en: "Blue", ru: "Синий" },
      caption: {
        ka: "ლურჯი მწვანეზე პირდაპირ მიდის, ამიტომ პირველი გადის.",
        en: "The blue car goes straight on at green, so it goes first.",
        ru: "Синий едет прямо на зелёный, поэтому он первый.",
      },
    },
    {
      id: "tram",
      ...TRAM,
      from: "n",
      to: "e",
      go: 2.4,
      label: { ka: "ტრამვაი", en: "Tram", ru: "Трамвай" },
      caption: {
        ka: "ტრამვაის წითელთან ერთად მწვანე ისარი უნთია: ასე მოძრაობისას ტრამვაიც უთმობს.",
        en: "The tram has red with a green arrow: in this case even a tram must give way.",
        ru: "У трамвая красный и зелёная стрелка: при таком движении уступает и трамвай.",
      },
    },
  ],
});
