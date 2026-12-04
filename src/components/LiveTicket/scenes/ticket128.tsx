import { crossroad } from "../crossroad";
import { RED_CAR, WHITE_CAR } from "../vehicles";

/**
 * Ticket 128, copied from its photo: the plate under our give-way sign shows the main road bending far side → right. The white car is on it.
 */
export default crossroad({
  lanes: [62, 76],
  scale: 0.74,
  arms: {
    n: { in: 2, out: 2, centre: "double", sign: "main" },
    e: { centre: "solid", crosswalk: true, sign: "main" },
    s: { in: 2, out: 2, centre: "double", crosswalk: true, sign: "giveWay" },
    w: { sign: "giveWay" },
  },
  main: ["n", "e"],
  plate: true,
  buildings: [
    [730, 0, 276, 110],
  ],
  trees: [
    [60, 60, 34],
    [170, 50],
    [280, 60, 30],
    [684, 30, 24],
    [200, 450, 34],
  ],
  vehicles: [
    {
      id: "white",
      ...WHITE_CAR,
      from: "n",
      to: "e",
      go: 0,
      label: { ka: "თეთრი", en: "White", ru: "Белый" },
      caption: {
        ka: "თეთრი მთავარ გზაზეა, ამიტომ პირველი გადის.",
        en: "The white car is on the main road, so it goes first.",
        ru: "Белый на главной дороге, поэтому едет первым.",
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
        ka: "წითელი მეორეხარისხოვან გზაზეა, ამიტომ თეთრს უთმობს.",
        en: "The red car is on the secondary road, so it gives way to the white one.",
        ru: "Красный на второстепенной дороге, поэтому уступает белому.",
      },
    },
  ],
});
