import { crossroad } from "../crossroad";
import { BLACK_CAR, TRAM } from "../vehicles";

/**
 * Ticket 69, copied from its photo: no signs, so the roads are equal. Trams go before our car; between themselves tram 1 is on the right of
 * tram 2.
 */
export default crossroad({
  lanes: [62, 76],
  scale: 0.74,
  arms: {
    n: { in: 2, out: 2, crosswalk: true },
    e: {},
    s: { in: 2, out: 2, centre: "double", crosswalk: true },
    w: {},
  },
  buildings: [
    [0, 0, 290, 106],
  ],
  grass: [
    [700, 0, 306, 130],
  ],
  trees: [
    [330, 40, 26],
    [740, 60, 30],
    [830, 50],
    [920, 70, 32],
    [200, 420, 36],
  ],
  vehicles: [
    {
      id: "tram1",
      ...TRAM,
      from: "w",
      to: "n",
      go: 0,
      label: { ka: "პირველი ტრამვაი", en: "Tram one", ru: "Первый трамвай" },
      caption: {
        ka: "პირველი ტრამვაი მეორეს მარჯვნიდან უახლოვდება, ამიტომ მასზე ადრე გადის.",
        en: "Tram one comes from tram two's right, so it goes before it.",
        ru: "Первый трамвай приближается ко второму справа, поэтому едет раньше него.",
      },
    },
    {
      id: "tram2",
      ...TRAM,
      from: "n",
      to: "e",
      go: 2.4,
      label: { ka: "მეორე ტრამვაი", en: "Tram two", ru: "Второй трамвай" },
      caption: {
        ka: "მეორე ტრამვაი მსუბუქზე ადრე გადის: თანაბარ გზებზე ტრამვაის უპირატესობა აქვს.",
        en: "Tram two goes before the car: on equal roads a tram has priority.",
        ru: "Второй трамвай едет раньше легкового: на равнозначных дорогах у трамвая преимущество.",
      },
    },
    {
      id: "car",
      ...BLACK_CAR,
      from: "s",
      to: "n",
      lane: 2,
      toLane: 2,
      go: 5.1,
      label: { ka: "მსუბუქი", en: "Car", ru: "Легковой" },
      caption: {
        ka: "მსუბუქი ორივე ტრამვაის უთმობს და ბოლოს გადის.",
        en: "The car gave way to both trams and goes last.",
        ru: "Легковой уступил обоим трамваям и едет последним.",
      },
    },
  ],
});
