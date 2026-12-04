import { crossroad } from "../crossroad";
import { TRAM, WHITE_CAR } from "../vehicles";

/**
 * Ticket 106, copied from its photo: the tram and the car come from the same side and have the same signal, so the tram goes first.
 */
export default crossroad({
  lanes: [62, 76],
  scale: 0.74,
  arms: {
    n: { in: 2, out: 2, crosswalk: true, light: "green" },
    e: { crosswalk: true },
    s: { in: 2, out: 2, stop: "line", light: "green" },
    w: {},
  },
  rails: [{ from: "n", to: "s" }, { from: "s", to: "n" }],
  buildings: [
    [760, 0, 246, 90],
  ],
  trees: [
    [100, 60, 34],
    [220, 60],
    [330, 50, 30],
    [690, 110, 26],
    [800, 450, 34],
    [900, 440],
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
      ...WHITE_CAR,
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
