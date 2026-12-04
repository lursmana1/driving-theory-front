import { crossroad } from "../crossroad";
import { BLUE_CAR, GREEN_CAR, TRAM } from "../vehicles";

/**
 * Ticket 68, copied from its photo: no signs, so the roads are equal. The tram goes first, then we go straight on and the green car turning left
 * gives way.
 */
export default crossroad({
  lanes: [62, 76],
  scale: 0.74,
  arms: {
    n: { in: 2, out: 2 },
    e: { centre: "solid", crosswalk: true },
    s: { in: 2, out: 2, centre: "double", crosswalk: true },
    w: { crosswalk: true },
  },
  buildings: [
    [0, 0, 270, 96],
    [740, 0, 266, 120],
  ],
  trees: [
    [330, 40],
    [330, 120, 24],
    [680, 40],
    [682, 120, 24],
    [920, 470, 32],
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
        ka: "თანაბარ გზებზე ტრამვაის უპირატესობა აქვს, ამიტომ პირველი გადის.",
        en: "On equal roads a tram has priority, so it goes first.",
        ru: "На равнозначных дорогах у трамвая преимущество, поэтому он едет первым.",
      },
    },
    {
      id: "blue",
      ...BLUE_CAR,
      from: "s",
      to: "n",
      go: 2.4,
      label: { ka: "ლურჯი", en: "Blue", ru: "Синий" },
      caption: {
        ka: "ლურჯი პირდაპირ მიდის, მწვანე კი მარცხნივ უხვევს. ამიტომ ჯერ ლურჯი გადის.",
        en: "The blue car goes straight on and the green one turns left, so the blue one goes before it.",
        ru: "Синий едет прямо, а зелёный поворачивает налево, поэтому сначала едет синий.",
      },
    },
    {
      id: "green",
      ...GREEN_CAR,
      from: "n",
      to: "e",
      lane: 2,
      go: 4.8,
      label: { ka: "მწვანე", en: "Green", ru: "Зелёный" },
      caption: {
        ka: "მწვანე მარცხნივ უხვევს, ამიტომ შემხვედრს უთმობს და ბოლოს გადის.",
        en: "The green car turns left, so it gives way to oncoming traffic and goes last.",
        ru: "Зелёный поворачивает налево, поэтому уступает встречному и едет последним.",
      },
    },
  ],
});
