import { crossroad } from "../crossroad";
import { GREY_CAR, RED_CAR, VAN } from "../vehicles";

/**
 * Ticket 134, copied from its photo: the plates show the main road bending from us to the left. The grey and the red car are on it, the
 * yellow minibus comes from the secondary road.
 */
export default crossroad({
  lanes: [60, 80],
  scale: 0.7,
  arms: {
    n: { in: 2, out: 2, centre: "solid" },
    e: { crosswalk: true, sign: "giveWay" },
    s: { in: 2, out: 2, centre: "double", sign: "main" },
    w: { centre: "solid", sign: "main" },
  },
  main: ["s", "w"],
  plate: true,
  buildings: [
    [0, 0, 270, 90],
    [740, 0, 266, 90],
    [830, 420, 176, 122],
  ],
  trees: [
    [320, 50, 28],
    [330, 140, 24],
    [690, 60, 26],
    [740, 400, 28],
  ],
  vehicles: [
    {
      id: "grey",
      ...GREY_CAR,
      from: "s",
      to: "w",
      go: 0,
      label: { ka: "რუხი", en: "Grey", ru: "Серый" },
      caption: {
        ka: "რუხი და წითელი მთავარ გზაზეა, რუხი კი წითელს მარჯვნიდან უახლოვდება.",
        en: "Grey and red are both on the main road, and grey comes from the red car's right.",
        ru: "Серый и красный на главной дороге, но серый приближается к красному справа.",
      },
    },
    {
      id: "red",
      ...RED_CAR,
      from: "w",
      to: "e",
      go: 2.6,
      label: { ka: "წითელი", en: "Red", ru: "Красный" },
      caption: {
        ka: "წითელი მთავარ გზაზეა, ყვითელი კი — მეორეხარისხოვანზე, ამიტომ ჯერ წითელი გადის.",
        en: "The red car is on the main road and the yellow one isn't, so red goes before it.",
        ru: "Красный на главной дороге, а жёлтый — на второстепенной, поэтому сначала едет красный.",
      },
    },
    {
      id: "yellow",
      ...VAN,
      from: "e",
      to: "s",
      go: 5.2,
      label: { ka: "ყვითელი", en: "Yellow", ru: "Жёлтый" },
      caption: {
        ka: "ყვითელი მეორეხარისხოვანი გზიდან გამოდის, ამიტომ ბოლოს გადის.",
        en: "The yellow one comes from the secondary road, so it goes last.",
        ru: "Жёлтый выезжает со второстепенной дороги, поэтому едет последним.",
      },
    },
  ],
});
