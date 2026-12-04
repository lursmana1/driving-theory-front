import { crossroad } from "../crossroad";
import { Officer } from "../people";
import { CREAM_CAR } from "../vehicles";

/**
 * Ticket 213, copied from its photo: the officer faces us with both arms out, so none of the four directions is open.
 */
export default crossroad({
  lanes: [84, 78],
  scale: 0.78,
  arms: {
    n: { crosswalk: true },
    e: { crosswalk: true },
    s: { centre: "solid", crosswalk: true },
    w: { crosswalk: true },
  },
  buildings: [
    [0, 0, 270, 84],
    [740, 0, 266, 84],
  ],
  trees: [
    [80, 120, 24],
    [200, 120, 24],
    [320, 40, 24],
    [690, 40, 24],
    [800, 120, 24],
    [920, 120, 24],
    [120, 440, 30],
    [880, 440, 30],
  ],
  surface: <Officer x={462} y={250} facing="s" arms="out" />,
  vehicles: [
    {
      id: "straight",
      ...CREAM_CAR,
      copyOf: "straight",
      from: "s",
      to: "n",
      stays: true,
      go: 0,
      mark: "stop",
      label: { ka: "ყველა მიმართულება", en: "All directions", ru: "Все направления" },
      caption: {
        ka: "მარეგულირებელი მკერდით შენკენ დგას, ხელები გაშლილი აქვს: უნდა გაჩერდე.",
        en: "The officer faces you with his arms out: you have to stop.",
        ru: "Регулировщик стоит к тебе грудью, руки в стороны: нужно остановиться.",
      },
    },
    {
      id: "right",
      ...CREAM_CAR,
      copyOf: "straight",
      from: "s",
      to: "e",
      stays: true,
      go: 0,
    },
    {
      id: "left",
      ...CREAM_CAR,
      copyOf: "straight",
      from: "s",
      to: "w",
      stays: true,
      go: 0,
    },
    {
      id: "back",
      ...CREAM_CAR,
      copyOf: "straight",
      from: "s",
      to: "s",
      stays: true,
      go: 0,
    },
  ],
});
