import { crossroad } from "../crossroad";
import { BLUE_CAR, MOTORCYCLE, RED_CAR } from "../vehicles";

/**
 * Ticket 119, copied from its photo: the plate under our main-road sign shows the main road bending from us to the right. The motorcycle is on it
 * too, on our right; the blue car is on the secondary road.
 */
export default crossroad({
  lanes: [62, 76],
  scale: 0.74,
  arms: {
    n: { in: 2, out: 2, crosswalk: true, sign: "giveWay" },
    e: { centre: "solid", sign: "main" },
    s: { in: 2, out: 2, centre: "double", crosswalk: true, sign: "main" },
    w: { sign: "giveWay" },
  },
  main: ["s", "e"],
  plate: true,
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
    [200, 450, 34],
  ],
  vehicles: [
    {
      id: "moto",
      ...MOTORCYCLE,
      from: "e",
      to: "s",
      go: 0,
      label: { ka: "მოტოციკლი", en: "Motorcycle", ru: "Мотоцикл" },
      caption: {
        ka: "მოტოციკლი მთავარ გზაზეა და წითელს მარჯვნიდან უახლოვდება, ამიტომ პირველი გადის.",
        en: "The motorcycle is on the main road and comes from the red car's right, so it goes first.",
        ru: "Мотоцикл на главной дороге и приближается к красному справа, поэтому он первый.",
      },
    },
    {
      id: "red",
      ...RED_CAR,
      from: "s",
      to: "n",
      lane: 2,
      toLane: 2,
      go: 2.4,
      label: { ka: "წითელი", en: "Red", ru: "Красный" },
      caption: {
        ka: "წითელიც მთავარ გზაზეა, ამიტომ მხოლოდ მოტოციკლს უთმობს.",
        en: "The red car is on the main road too, so it gives way only to the motorcycle.",
        ru: "Красный тоже на главной, поэтому уступает только мотоциклу.",
      },
    },
    {
      id: "blue",
      ...BLUE_CAR,
      from: "w",
      to: "e",
      go: 4.8,
      label: { ka: "ლურჯი", en: "Blue", ru: "Синий" },
      caption: {
        ka: "ლურჯი მეორეხარისხოვან გზაზეა, ამიტომ მთავარს უთმობს და ბოლოს გადის.",
        en: "The blue car is on the secondary road, so it gives way to the main one and goes last.",
        ru: "Синий на второстепенной дороге, поэтому уступает главной и едет последним.",
      },
    },
  ],
});
