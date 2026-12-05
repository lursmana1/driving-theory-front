import { entryLane, exitLane, OUTER, ring, roundabout } from "../roundabout";
import { MOPED, VAN } from "../vehicles";

/**
 * Ticket 70, copied from its photo (the roundabout of ticket 13, this time with no give-way sign at the entry): only the roundabout
 * sign stands there, so the order is not set and the motorcycle in the ring gives way to the yellow van coming from its right.
 */
export default roundabout({
  scale: 0.62,
  vehicles: [
    {
      id: "van",
      ...VAN,
      lines: [entryLane("se", 284), ring(OUTER, 30), ring(OUTER, -60), ring(OUTER, -130), exitLane("nw")],
      radii: [90, OUTER, OUTER, 90],
      go: 0,
      label: { ka: "ყვითელი", en: "Yellow", ru: "Жёлтый" },
      caption: {
        ka: "„დაუთმე გზა“ აქ არ დგას, ყვითელი კი მოტოციკლს მარჯვნიდან უახლოვდება.",
        en: "There is no give-way sign here, and the yellow van comes from the motorcycle's right.",
        ru: "Знака «Уступите дорогу» здесь нет, а жёлтый приближается к мотоциклу справа.",
      },
    },
    {
      id: "moto",
      ...MOPED,
      lines: [ring(OUTER, 125), ring(OUTER, 35), exitLane("e")],
      radii: [OUTER, 80],
      blinker: "right",
      go: 2.8,
      label: { ka: "მოტოციკლი", en: "Motorcycle", ru: "Мотоцикл" },
      caption: {
        ka: "წრეზე მყოფი მოტოციკლი მარჯვნიდან მომავალ ყვითელს უთმობს.",
        en: "The motorcycle on the ring gives way to the yellow van on its right.",
        ru: "Мотоцикл на кольце уступает жёлтому, который приближается справа.",
      },
    },
  ],
});
