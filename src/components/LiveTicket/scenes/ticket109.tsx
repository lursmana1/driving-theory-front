import { crossroad } from "../crossroad";
import { RED_CAR, TRAM } from "../vehicles";

/**
 * Ticket 109, copied from its photo: the tram and the red car come from the same side and have the same signal (red with a green arrow to the
 * left), so the tram goes first.
 */
export default crossroad({
  lanes: [62, 76],
  scale: 0.74,
  arms: {
    n: { in: 2, out: 2, crosswalk: true, light: "redLeft" },
    e: {},
    s: { in: 2, out: 2, crosswalk: true, stop: "line" },
    w: {},
  },
  rails: [{ from: "e", to: "n" }],
  buildings: [
    [740, 0, 266, 110],
  ],
  trees: [
    [330, 40, 26],
    [680, 40, 28],
    [200, 440, 32],
    [860, 450, 30],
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
        ka: "სიგნალი ორივეს მოძრაობის ნებას რთავს. ასეთ დროს უპირატესობა ტრამვაის აქვს.",
        en: "The signal lets both go. Then a tram has priority, so it goes first.",
        ru: "Сигнал разрешает движение обоим. Тогда у трамвая преимущество, и он едет первым.",
      },
    },
    {
      id: "car",
      ...RED_CAR,
      from: "n",
      to: "n",
      lane: 2,
      go: 2.4,
      label: { ka: "მსუბუქი", en: "Car", ru: "Легковой" },
      caption: {
        ka: "მსუბუქი უკან ბრუნდება და ტრამვაის გზას კვეთს, ამიტომ მას უთმობს.",
        en: "The car makes a U-turn across the tram's path, so it gives way to it.",
        ru: "Легковой при развороте пересекает путь трамвая, поэтому уступает ему.",
      },
    },
  ],
});
