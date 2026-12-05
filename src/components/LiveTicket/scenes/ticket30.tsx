import { crossroad } from "../crossroad";
import { BLACK_CAR, MOTORCYCLE, TRAM } from "../vehicles";

/**
 * Ticket 30, copied from its photo: the plate under our give-way sign shows the main road from the far side to the left. The tram and the
 * dark car come from the far side, on the main road; between them the tram has priority. The motorcycle is on the secondary road.
 */
export default crossroad({
  lanes: [64, 76],
  scale: 0.74,
  arms: {
    n: { in: 2, out: 2, sign: "main" },
    e: { crosswalk: true, sign: "giveWay" },
    s: { centre: "solid", crosswalk: true, stop: "teeth", sign: "giveWay" },
    w: { crosswalk: true, sign: "main" },
  },
  main: ["n", "w"],
  plate: true,
  buildings: [
    [0, 0, 260, 90],
    [760, 0, 246, 110],
  ],
  trees: [
    [300, 40, 24],
    [700, 40, 24],
    [120, 450, 30],
    [880, 450, 30],
  ],
  vehicles: [
    {
      id: "tram",
      ...TRAM,
      from: "n",
      to: "w",
      go: 0,
      label: { ka: "ტრამვაი", en: "Tram", ru: "Трамвай" },
      caption: {
        ka: "ტრამვაი და მსუბუქი მთავარ გზაზე არიან. მათ შორის უპირატესობა ტრამვაის აქვს.",
        en: "The tram and the car are on the main road; between them the tram has priority.",
        ru: "Трамвай и легковой на главной дороге; между ними преимущество у трамвая.",
      },
    },
    {
      id: "car",
      ...BLACK_CAR,
      from: "n",
      to: "e",
      lane: 2,
      go: 2.8,
      label: { ka: "მსუბუქი", en: "Car", ru: "Легковой" },
      caption: {
        ka: "მსუბუქი მთავარ გზაზეა, ამიტომ მოტოციკლზე ადრე გადის.",
        en: "The car is on the main road, so it goes before the motorcycle.",
        ru: "Легковой на главной дороге, поэтому едет раньше мотоцикла.",
      },
    },
    {
      id: "moto",
      ...MOTORCYCLE,
      from: "s",
      to: "n",
      go: 5.6,
      label: { ka: "მოტოციკლი", en: "Motorcycle", ru: "Мотоцикл" },
      caption: {
        ka: "მოტოციკლი მეორეხარისხოვან გზაზეა: ორივეს უთმობს და ბოლოს გადის.",
        en: "The motorcycle is on the secondary road: it gives way to both and goes last.",
        ru: "Мотоцикл на второстепенной дороге: уступает обоим и едет последним.",
      },
    },
  ],
});
