import { crossroad } from "../crossroad";
import { BUS, MOTORCYCLE, TRAM, WHITE_CAR } from "../vehicles";

/**
 * Ticket 76, copied from its photo: the plate under our give-way sign shows the main road bending far side → left. So the bus and the
 * motorcycle are on the main road, the motorcycle on the bus's right. The tram and our car go last, together.
 */
export default crossroad({
  lanes: [62, 76],
  scale: 0.72,
  arms: {
    n: { in: 2, out: 2, crosswalk: true, sign: "main" },
    e: { crosswalk: true, sign: "giveWay" },
    s: { in: 2, out: 2, crosswalk: true, stop: "teeth", sign: "giveWay" },
    w: { crosswalk: true, sign: "main" },
  },
  main: ["n", "w"],
  plate: true,
  buildings: [
    [180, 0, 130, 90],
  ],
  grass: [
    [0, 0, 160, 130],
    [700, 0, 306, 120],
  ],
  trees: [
    [50, 60, 34],
    [120, 50],
    [730, 50, 32],
    [830, 70],
    [930, 46, 34],
    [800, 430, 32],
  ],
  vehicles: [
    {
      id: "moto",
      ...MOTORCYCLE,
      from: "w",
      to: "e",
      go: 0,
      label: { ka: "მოტოციკლი", en: "Motorcycle", ru: "Мотоцикл" },
      caption: {
        ka: "მოტოციკლი მთავარ გზაზეა და ავტობუსს მარჯვნიდან უახლოვდება, ამიტომ პირველია.",
        en: "The motorcycle is on the main road and comes from the bus's right, so it goes first.",
        ru: "Мотоцикл на главной дороге и приближается к автобусу справа, поэтому он первый.",
      },
    },
    {
      id: "bus",
      ...BUS,
      from: "n",
      to: "e",
      go: 2.4,
      label: { ka: "ავტობუსი", en: "Bus", ru: "Автобус" },
      caption: {
        ka: "ავტობუსიც მთავარ გზაზეა, ამიტომ ტრამვაისა და მსუბუქზე ადრე გადის.",
        en: "The bus is on the main road too, so it goes before the tram and the car.",
        ru: "Автобус тоже на главной дороге, поэтому едет раньше трамвая и легкового.",
      },
    },
    {
      id: "tram",
      ...TRAM,
      from: "s",
      to: "n",
      go: 5.1,
      label: { ka: "ტრამვაი, მსუბუქი", en: "Tram, car", ru: "Трамвай, легковой" },
      caption: {
        ka: "ტრამვაი და მსუბუქი მეორეხარისხოვან გზაზე არიან და ბოლოს ერთად გადიან.",
        en: "The tram and the car are on the secondary road. Both go straight on, so they go together.",
        ru: "Трамвай и легковой на второстепенной дороге. Оба едут прямо, поэтому едут вместе.",
      },
    },
    {
      id: "car",
      ...WHITE_CAR,
      from: "s",
      to: "n",
      lane: 2,
      toLane: 2,
      numberRight: true,
      go: 5.1,
    },
  ],
});
