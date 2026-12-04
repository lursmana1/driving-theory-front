import { crossroad } from "../crossroad";
import { BLUE_CAR, GREEN_CAR, truck } from "../vehicles";

/**
 * Ticket 114, copied from its photo: the plate under our give-way sign shows the main road bending far side → right. The green car and the truck
 * are on it, so we give way to both.
 */
export default crossroad({
  lanes: [80, 76],
  scale: 0.8,
  arms: {
    n: { crosswalk: true, sign: "main" },
    e: { crosswalk: true, sign: "main" },
    s: { centre: "solid", crosswalk: true, stop: "teeth", sign: "giveWay" },
    w: { sign: "giveWay" },
  },
  main: ["n", "e"],
  plate: true,
  buildings: [
    [0, 0, 290, 106],
  ],
  grass: [
    [300, 420, 80, 50],
  ],
  trees: [
    [346, 36, 24],
    [700, 50, 32],
    [800, 60],
    [900, 50, 34],
    [800, 450, 30],
  ],
  vehicles: [
    {
      id: "green",
      ...GREEN_CAR,
      from: "n",
      to: "e",
      go: 0,
      label: { ka: "მწვანე", en: "Green", ru: "Зелёный" },
      caption: {
        ka: "მწვანე მთავარ გზაზე სატვირთოს მარჯვნივაა, ამიტომ პირველი გადის.",
        en: "The green car is on the main road and comes from the truck's right, so it goes first.",
        ru: "Зелёный на главной дороге и приближается к грузовику справа, поэтому он первый.",
      },
    },
    {
      id: "truck",
      ...truck({ cab: "#d6343a", bed: "#c3c9d0", inside: "#9aa3ad", box: true }),
      from: "e",
      to: "w",
      go: 2.4,
      label: { ka: "სატვირთო", en: "Truck", ru: "Грузовик" },
      caption: {
        ka: "სატვირთოც მთავარ გზაზეა, ამიტომ მწვანის შემდეგ ის გადის.",
        en: "The truck is on the main road too, so it goes next, before the blue car.",
        ru: "Грузовик тоже на главной дороге, поэтому едет следующим, раньше синего.",
      },
    },
    {
      id: "blue",
      ...BLUE_CAR,
      from: "s",
      to: "n",
      go: 4.8,
      label: { ka: "ლურჯი", en: "Blue", ru: "Синий" },
      caption: {
        ka: "ლურჯი მეორეხარისხოვან გზაზეა, ამიტომ ორივეს უთმობს.",
        en: "The blue car is on the secondary road, so it gives way to both.",
        ru: "Синий на второстепенной дороге, поэтому уступает обоим.",
      },
    },
  ],
});
