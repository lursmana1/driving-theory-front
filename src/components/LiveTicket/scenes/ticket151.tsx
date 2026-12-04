import { crossroad } from "../crossroad";
import { YELLOW_CAR } from "../vehicles";

/**
 * Ticket 151, copied from its photo: yellow flashes in every light, we are on the main road.
 */
export default crossroad({
  lanes: [84, 80],
  scale: 0.78,
  centreY: 250,
  arms: {
    n: { centre: "solid", crosswalk: true, stop: "line", sign: "main", light: "yellowFlashing" },
    e: { crosswalk: true, light: "yellowFlashing" },
    s: { centre: "solid", crosswalk: true, stop: "line", sign: "main", light: "yellowFlashing", bigLight: true },
    w: { crosswalk: true, light: "yellowFlashing" },
  },
  grass: [[700, 0, 306, 100]],
  trees: [
    [80, 100, 26],
    [210, 60, 28],
    [330, 110, 24],
    [690, 40, 24],
    [90, 440, 34],
    [230, 490, 26],
    [940, 470, 30],
  ],
  vehicles: [
    {
      id: "car",
      ...YELLOW_CAR,
      from: "s",
      to: "n",
      go: 2.6,
      mark: "go",
      label: { ka: "მოციმციმე ყვითელი", en: "Flashing yellow", ru: "Мигающий жёлтый" },
      caption: {
        ka: "მოციმციმე ყვითელი მოძრაობის ნებას რთავს, თან გაფრთხილებს: იყავი ყურადღებით.",
        en: "Flashing yellow lets you drive on and warns you at the same time: be careful.",
        ru: "Мигающий жёлтый разрешает движение и предупреждает: будь внимателен.",
      },
    },
  ],
});
