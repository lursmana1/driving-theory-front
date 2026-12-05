import { crossroad } from "../crossroad";
import { BLUE_CAR, TRAM, truck } from "../vehicles";

/**
 * Ticket 103, copied from its photo: the truck has green; the tram and the blue car have red with a green arrow to the right, so they both
 * turn right after it.
 */
export default crossroad({
  lanes: [62, 64],
  scale: 0.68,
  arms: {
    n: { centre: "solid", crosswalk: true, light: "red" },
    e: { in: 2, out: 2, centre: "solid", crosswalk: true, light: "red" },
    s: { in: 2, out: 2, centre: "solid", stop: "line", light: "redRight" },
    w: { in: 2, out: 2, centre: "solid", light: "green" },
  },
  buildings: [
    [0, 0, 330, 84],
    [680, 0, 326, 84],
  ],
  trees: [
    [60, 118, 24],
    [200, 118, 24],
    [840, 118, 24],
    [90, 470, 30],
  ],
  vehicles: [
    {
      id: "truck",
      ...truck({ cab: "#d9dee3", bed: "#59636e", inside: "#3f4851", box: true }),
      from: "w",
      to: "e",
      go: 0,
      label: { ka: "სატვირთო", en: "Truck", ru: "Грузовик" },
      caption: {
        ka: "სატვირთოს მწვანე უნთია, ამიტომ პირველი გადის.",
        en: "The truck has green, so it goes first.",
        ru: "У грузовика зелёный, поэтому он едет первым.",
      },
    },
    {
      id: "tram",
      ...TRAM,
      from: "s",
      to: "e",
      toLane: 1,
      go: 3,
      label: { ka: "ტრამვაი, მსუბუქი", en: "Tram, car", ru: "Трамвай, легковой" },
      caption: {
        ka: "წითელთან ერთად ისარზე მიმავალი ტრამვაი და მსუბუქი სატვირთოს უთმობენ.",
        en: "Turning on the green arrow with red, the tram and the car give way to the truck.",
        ru: "Поворачивая по стрелке при красном, трамвай и легковой уступают грузовику.",
      },
    },
    {
      id: "blue",
      ...BLUE_CAR,
      from: "s",
      to: "e",
      lane: 2,
      toLane: 2,
      go: 3,
    },
  ],
});
