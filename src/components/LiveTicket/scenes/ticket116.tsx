import { crossroad } from "../crossroad";
import { LIGHT_BLUE_CAR, VAN } from "../vehicles";

/**
 * Ticket 116, copied from its photo: our car has red with a green arrow to the right, the yellow minibus has green.
 */
export default crossroad({
  lanes: [80, 76],
  scale: 0.8,
  arms: {
    n: { crosswalk: true },
    e: { crosswalk: true },
    s: { centre: "solid", crosswalk: true, stop: "line", light: "redRight" },
    w: { crosswalk: true, light: "green" },
  },
  buildings: [
    [0, 0, 290, 106],
    [712, 0, 294, 106],
  ],
  trees: [
    [346, 36, 24],
    [664, 36, 24],
    [240, 450, 30],
    [800, 440, 30],
  ],
  vehicles: [
    {
      id: "yellow",
      ...VAN,
      from: "w",
      to: "e",
      go: 0,
      label: { ka: "ყვითელი", en: "Yellow", ru: "Жёлтый" },
      caption: {
        ka: "ყვითელი მწვანეზე პირდაპირ მიდის, ამიტომ პირველი გადის.",
        en: "The yellow one goes straight on at green, so it goes first.",
        ru: "Жёлтый едет прямо на зелёный, поэтому он первый.",
      },
    },
    {
      id: "lblue",
      ...LIGHT_BLUE_CAR,
      from: "s",
      to: "e",
      go: 2.4,
      label: { ka: "ცისფერი", en: "Light blue", ru: "Голубой" },
      caption: {
        ka: "ცისფერს წითელთან ერთად მწვანე ისარი უნთია: ასე მოძრაობისას სხვებს უთმობს.",
        en: "The light blue car has red with a green arrow: in this case it must give way to others.",
        ru: "У голубого красный и зелёная стрелка: при таком движении он уступает другим.",
      },
    },
  ],
});
