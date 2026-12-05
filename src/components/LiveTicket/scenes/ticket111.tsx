import { WHITE_VAN } from "../placesH";
import { entryLane, exitLane, OUTER, ring, roundabout } from "../roundabout";
import { BLUE_CAR } from "../vehicles";

/**
 * Ticket 111, copied from its photo: the white minibus comes into the ring from the right-hand road and drives on to the left; the blue car
 * enters from the south-east road, past its give-way sign, and comes after it.
 */
export default roundabout({
  scale: 0.62,
  giveWay: true,
  vehicles: [
    {
      id: "van",
      ...WHITE_VAN,
      lines: [entryLane("e", 330), ring(OUTER, -50), ring(OUTER, -130), exitLane("nw")],
      radii: [90, OUTER, 90],
      go: 0,
      label: { ka: "თეთრი", en: "White", ru: "Белый" },
      caption: {
        ka: "თეთრი მიკროავტობუსი ლურჯს მარჯვნიდან უახლოვდება, ამიტომ პირველი გადის.",
        en: "The white minibus comes from the blue car's right, so it goes first.",
        ru: "Белый микроавтобус приближается к синему справа, поэтому едет первым.",
      },
    },
    {
      id: "blue",
      ...BLUE_CAR,
      lines: [entryLane("se", 284), ring(OUTER, 30), ring(OUTER, -60), ring(OUTER, -130), exitLane("nw")],
      radii: [90, OUTER, OUTER, 90],
      go: 2.8,
      label: { ka: "ლურჯი", en: "Blue", ru: "Синий" },
      caption: {
        ka: "ლურჯს თეთრი მიკროავტობუსი მარჯვნიდან უახლოვდება, ამიტომ მას გზას უთმობს.",
        en: "The white minibus comes from the blue car's right, so the blue car gives way to it.",
        ru: "Белый микроавтобус приближается к синему справа, поэтому синий его пропускает.",
      },
    },
  ],
});
