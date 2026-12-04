import { crossroad } from "../crossroad";
import { RED_CAR, TRAM, VAN } from "../vehicles";

/**
 * Ticket 50, copied from its photo: no signs, so the roads are equal. Trams go before cars; between themselves tram B turns left and gives
 * way to tram A. Then the yellow minibus is on the red car's right.
 */
export default crossroad({
  lanes: [62, 60],
  scale: 0.7,
  arms: {
    n: { in: 2, out: 2, crosswalk: true },
    e: { in: 2, out: 2 },
    s: { in: 2, out: 2, crosswalk: true },
    w: { in: 2, out: 2 },
  },
  buildings: [
    [0, 0, 300, 96],
    [740, 0, 266, 96],
  ],
  trees: [
    [340, 110, 28],
    [670, 40, 28],
    [700, 120, 24],
    [860, 440, 30],
    [940, 420],
  ],
  vehicles: [
    {
      id: "tramA",
      ...TRAM,
      from: "w",
      to: "e",
      go: 0,
      label: { ka: "ტრამვაი A", en: "Tram A", ru: "Трамвай A" },
      caption: {
        ka: "ტრამვაი A პირდაპირ მიდის, B კი მარცხნივ უხვევს. ამიტომ ჯერ A გადის.",
        en: "Tram A goes straight on and B turns left, so A goes first.",
        ru: "Трамвай A едет прямо, а B поворачивает налево, поэтому сначала едет A.",
      },
    },
    {
      id: "tramB",
      ...TRAM,
      from: "e",
      to: "s",
      go: 2.4,
      label: { ka: "ტრამვაი B", en: "Tram B", ru: "Трамвай B" },
      caption: {
        ka: "ტრამვაი B ავტომობილებზე ადრე გადის: თანაბარ გზებზე ტრამვაის უპირატესობა აქვს.",
        en: "Tram B goes before the cars: on equal roads a tram has priority.",
        ru: "Трамвай B едет раньше машин: на равнозначных дорогах у трамвая преимущество.",
      },
    },
    {
      id: "yellow",
      ...VAN,
      from: "s",
      to: "w",
      go: 4.8,
      label: { ka: "ყვითელი", en: "Yellow", ru: "Жёлтый" },
      caption: {
        ka: "ყვითელი წითელს მარჯვნიდან უახლოვდება, ამიტომ მასზე ადრე გადის.",
        en: "The yellow one comes from the red car's right, so it goes before it.",
        ru: "Жёлтый приближается к красному справа, поэтому едет раньше него.",
      },
    },
    {
      id: "red",
      ...RED_CAR,
      from: "w",
      to: "e",
      lane: 2,
      toLane: 2,
      go: 7.2,
      label: { ka: "წითელი", en: "Red", ru: "Красный" },
      caption: {
        ka: "წითელს მარჯვნივ ყვითელი ჰყავდა, ამიტომ ბოლოს გადის.",
        en: "The yellow one was on the red car's right, so the red car goes last.",
        ru: "Справа от красного был жёлтый, поэтому красный едет последним.",
      },
    },
  ],
});
