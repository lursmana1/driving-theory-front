import { entryLane, exitLane, INNER, OUTER, ring, roundabout } from "../roundabout";
import { BLUE_CAR, RED_CAR } from "../vehicles";

/**
 * Ticket 13, copied from its photo: the blue car has just passed its give-way sign and is on the ring. The sign only counts for the
 * crossing it stands before; where the red car leaves the ring, the blue one comes from its right.
 */
export default roundabout({
  scale: 0.62,
  giveWay: true,
  vehicles: [
    {
      id: "blue",
      ...BLUE_CAR,
      lines: [entryLane("se", 284), ring(OUTER, 30), ring(OUTER, -60), ring(OUTER, -130), exitLane("nw")],
      radii: [90, OUTER, OUTER, 90],
      go: 0,
      label: { ka: "ლურჯი", en: "Blue", ru: "Синий" },
      caption: {
        ka: "ლურჯმა თავისი ნიშანი უკვე გაიარა და წითელს მარჯვნიდან უახლოვდება.",
        en: "The blue car has already passed its sign and comes from the red car's right.",
        ru: "Синий уже проехал свой знак и приближается к красному справа.",
      },
    },
    {
      id: "red",
      ...RED_CAR,
      lines: [ring(INNER, 119), ring(INNER, 35), exitLane("e")],
      radii: [INNER, 80],
      blinker: "right",
      go: 2.6,
      label: { ka: "წითელი", en: "Red", ru: "Красный" },
      caption: {
        ka: "წრიდან გასვლისას წითელი ლურჯის გზას კვეთს, ამიტომ მარჯვნიდან მომავალს უთმობს.",
        en: "Leaving the ring, the red car crosses the blue car's path, so it gives way to the car on its right.",
        ru: "Съезжая с круга, красный пересекает путь синего, поэтому уступает тому, кто справа.",
      },
    },
  ],
});
