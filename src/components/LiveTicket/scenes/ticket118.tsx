import { crossroad } from "../crossroad";
import { RED_CAR, TRAM, WHITE_CAR } from "../vehicles";

/**
 * Ticket 118, copied from its photo: the lights flash yellow, so the signs decide. The plate under our sign shows the main road bending from us to
 * the left. The white car gives way only to us; the tram is on the secondary road.
 */
export default crossroad({
  lanes: [50, 70],
  scale: 0.62,
  arms: {
    n: { in: 3, out: 3, sign: "giveWay" },
    e: { sign: "giveWay", light: "yellow" },
    s: { in: 3, out: 3, centre: "double", crosswalk: true, stop: "line", sign: "main", light: "yellow" },
    w: { sign: "main", light: "yellow" },
  },
  main: ["s", "w"],
  plate: true,
  rails: [{ from: "w", to: "e" }],
  buildings: [
    [0, 0, 240, 100],
    [770, 0, 236, 100],
  ],
  trees: [
    [706, 60, 28],
    [100, 450, 34],
    [860, 450, 34],
  ],
  vehicles: [
    {
      id: "red",
      ...RED_CAR,
      from: "s",
      to: "n",
      lane: 2,
      toLane: 2,
      go: 0,
      label: { ka: "წითელი", en: "Red", ru: "Красный" },
      caption: {
        ka: "წითელი მთავარ გზაზეა და თეთრს მარჯვნიდან უახლოვდება, ამიტომ პირველი გადის.",
        en: "The red car is on the main road and comes from the white car's right, so it goes first.",
        ru: "Красный на главной дороге и приближается к белому справа, поэтому он первый.",
      },
    },
    {
      id: "white",
      ...WHITE_CAR,
      from: "w",
      to: "n",
      go: 2.4,
      label: { ka: "თეთრი", en: "White", ru: "Белый" },
      caption: {
        ka: "თეთრიც მთავარ გზაზეა, ამიტომ მხოლოდ წითელს უთმობს, ტრამვაის კი არა.",
        en: "The white car is on the main road too, so it gives way only to the red one, not to the tram.",
        ru: "Белый тоже на главной, поэтому уступает только красному, а не трамваю.",
      },
    },
    {
      id: "tram",
      ...TRAM,
      from: "e",
      to: "w",
      go: 4.8,
      label: { ka: "ტრამვაი", en: "Tram", ru: "Трамвай" },
      caption: {
        ka: "ტრამვაი მეორეხარისხოვან გზაზეა, ამიტომ ბოლოს გადის.",
        en: "The tram is on the secondary road, so it goes last.",
        ru: "Трамвай на второстепенной дороге, поэтому едет последним.",
      },
    },
  ],
});
