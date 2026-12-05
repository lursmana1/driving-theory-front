import { crossroad } from "../crossroad";
import { POLICE, TRAM, VAN } from "../vehicles";

/**
 * Ticket 1012, copied from its photo: main-road signs on our road and the far one, give-way lines on the sides. The police car has only its
 * blue beacon on (no siren), so it has no priority: turning left, it gives way to the oncoming tram. The minibus is on the secondary road.
 */
export default crossroad({
  lanes: [62, 72],
  scale: 0.7,
  arms: {
    n: { in: 2, out: 2, crosswalk: true, sign: "main" },
    e: { crosswalk: true, stop: "teeth", sign: "giveWay" },
    s: { in: 2, out: 2, crosswalk: true, sign: "main" },
    w: { stop: "teeth", sign: "giveWay" },
  },
  main: ["n", "s"],
  mainStep: 0,
  rails: [{ from: "s", to: "n" }],
  buildings: [
    [0, 0, 330, 100],
    [690, 0, 316, 100],
  ],
  trees: [
    [110, 460, 30],
    [890, 460, 30],
  ],
  vehicles: [
    {
      id: "tram",
      ...TRAM,
      from: "n",
      to: "s",
      go: 0,
      label: { ka: "ტრამვაი", en: "Tram", ru: "Трамвай" },
      caption: {
        ka: "ტრამვაი მთავარ გზაზეა და პირდაპირ მიდის: პირველი გადის.",
        en: "The tram is on the main road and goes straight on: it goes first.",
        ru: "Трамвай на главной дороге и едет прямо: он первый.",
      },
    },
    {
      id: "police",
      ...POLICE,
      from: "s",
      to: "w",
      lane: 2,
      go: 3,
      label: { ka: "პოლიცია", en: "Police", ru: "Полиция" },
      caption: {
        ka: "სირენის გარეშე ლურჯი შუქურა უპირატესობას არ იძლევა: პოლიცია ტრამვაის უთმობს.",
        en: "Without a siren a blue beacon gives no priority: the police yield to the tram.",
        ru: "Синий маячок без сирены не даёт преимущества: полиция уступает трамваю.",
      },
    },
    {
      id: "bus",
      ...VAN,
      from: "w",
      to: "n",
      go: 6,
      label: { ka: "ავტობუსი", en: "Bus", ru: "Автобус" },
      caption: {
        ka: "ავტობუსი მეორეხარისხოვან გზაზეა, ამიტომ ორივეს უთმობს.",
        en: "The bus is on the secondary road, so it gives way to both.",
        ru: "Автобус на второстепенной, поэтому уступает обоим.",
      },
    },
  ],
});
