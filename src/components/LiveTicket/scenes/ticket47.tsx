import { crossroad } from "../crossroad";
import { BLUE_CAR, TRAM, YELLOW_CAR, truck } from "../vehicles";

/**
 * Ticket 47, copied from its photo: no signs, so the roads are equal. The tram and the truck are on the yellow car's right; the blue car is on
 * its left, so it waits for the yellow one.
 */
export default crossroad({
  lanes: [62, 76],
  scale: 0.74,
  arms: {
    n: { in: 2, out: 2 },
    e: {},
    s: { in: 2, out: 2 },
    w: {},
  },
  rails: [{ from: "s", to: "n" }],
  grass: [
    [0, 0, 350, 150],
  ],
  trees: [
    [60, 60, 34],
    [170, 70],
    [300, 60, 34],
    [690, 60, 28],
    [820, 90, 32],
    [940, 60, 34],
    [860, 450, 30],
    [180, 450, 34],
  ],
  vehicles: [
    {
      id: "tram",
      ...TRAM,
      from: "n",
      to: "s",
      go: 0,
      label: { ka: "ტრამვაი, სატვირთო", en: "Tram, truck", ru: "Трамвай, грузовик" },
      caption: {
        ka: "ტრამვაისა და სატვირთოს მარჯვნიდან არავინ უახლოვდება, ამიტომ პირველები გადიან.",
        en: "Nobody comes from the right of the tram and the truck, so they go first.",
        ru: "Справа от трамвая и грузовика никого нет, поэтому они едут первыми.",
      },
    },
    {
      id: "truck",
      ...truck({ cab: "#d6343a", bed: "#d5dbe1", inside: "#aeb7c0", box: true }),
      from: "n",
      to: "s",
      lane: 2,
      toLane: 2,
      numberRight: true,
      go: 0,
    },
    {
      id: "yellow",
      ...YELLOW_CAR,
      from: "e",
      to: "w",
      go: 2.4,
      label: { ka: "ყვითელი", en: "Yellow", ru: "Жёлтый" },
      caption: {
        ka: "ყვითელმა ტრამვაისა და სატვირთოს დაუთმო: ისინი მარჯვნიდან უახლოვდებოდნენ.",
        en: "The yellow car gave way to the tram and the truck: they came from its right.",
        ru: "Жёлтый уступил трамваю и грузовику: они приближались справа.",
      },
    },
    {
      id: "blue",
      ...BLUE_CAR,
      from: "s",
      to: "n",
      lane: 2,
      toLane: 2,
      go: 4.8,
      label: { ka: "ლურჯი", en: "Blue", ru: "Синий" },
      caption: {
        ka: "ლურჯს მარჯვნივ ყვითელი ჰყავდა, ამიტომ ბოლოს გადის.",
        en: "The yellow car was on the blue car's right, so the blue one goes last.",
        ru: "Справа от синего был жёлтый, поэтому синий едет последним.",
      },
    },
  ],
});
