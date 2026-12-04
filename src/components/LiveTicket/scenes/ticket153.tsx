import { crossroad } from "../crossroad";
import { WHITE_CAR } from "../vehicles";

/**
 * Ticket 153, copied from its photo: red and yellow are lit together on the main road. The car stays, then goes when green
 * comes; the double without a drawing carries the ✕.
 */
export default crossroad({
  lanes: [84, 80],
  scale: 0.78,
  centreY: 250,
  arms: {
    n: { centre: "solid", crosswalk: true, stop: "line", light: "redYellow", lightFrom: { step: 1, light: "green" } },
    e: { crosswalk: true, light: "yellow", lightFrom: { step: 1, light: "red" } },
    s: {
      centre: "solid",
      crosswalk: true,
      stop: "line",
      sign: "main",
      light: "redYellow",
      lightFrom: { step: 1, light: "green" },
      bigLight: true,
    },
    w: { crosswalk: true, light: "yellow", lightFrom: { step: 1, light: "red" } },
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
      id: "waits",
      art: null,
      size: WHITE_CAR.size,
      copyOf: "car",
      from: "s",
      to: "n",
      stays: true,
      go: 1.8,
      mark: "stop",
      label: { ka: "წითელი და ყვითელი", en: "Red and yellow", ru: "Красный и жёлтый" },
      caption: {
        ka: "წითელი და ყვითელი ერთად მოძრაობას კრძალავს: მწვანე მალე აინთება, დაელოდე.",
        en: "Red and yellow together forbid driving: green is coming soon, so wait.",
        ru: "Красный и жёлтый вместе запрещают движение: скоро загорится зелёный, подожди.",
      },
    },
    {
      id: "car",
      ...WHITE_CAR,
      copyOf: "car",
      from: "s",
      to: "n",
      numberRight: true,
      go: 5.2,
      mark: "go",
      label: { ka: "მწვანე", en: "Green", ru: "Зелёный" },
      caption: {
        ka: "მწვანე აინთო: ახლა შეგიძლია პირდაპირ წახვიდე.",
        en: "Green is on: now you may go straight on.",
        ru: "Загорелся зелёный: теперь можно ехать прямо.",
      },
    },
  ],
});
