import { crossroad } from "../crossroad";
import { LIGHT_BLUE_CAR, RED_CAR } from "../vehicles";

/**
 * Ticket 175, copied from its photo: we have red with a green arrow straight on, the light blue car has green.
 */
export default crossroad({
  lanes: [80, 76],
  scale: 0.8,
  arms: {
    n: { centre: "dashed" },
    e: { centre: "solid" },
    s: { centre: "solid", stop: "line", light: "redUp" },
    w: { centre: "solid", light: "green" },
  },
  grass: [
    [0, 0, 370, 140],
    [650, 0, 356, 140],
    [0, 410, 340, 132],
  ],
  trees: [
    [50, 60, 34],
    [150, 40],
    [240, 80],
    [330, 40, 24],
    [690, 60, 24],
    [780, 40, 32],
    [880, 70],
    [965, 40, 32],
    [280, 470, 36],
  ],
  vehicles: [
    {
      id: "lblue",
      ...LIGHT_BLUE_CAR,
      from: "w",
      to: "n",
      go: 0,
      label: { ka: "ღია ლურჯი", en: "Light blue", ru: "Голубой" },
      caption: {
        ka: "ღია ლურჯს მწვანე უნთია, ამიტომ პირველი გადის.",
        en: "The light blue car has green, so it goes first.",
        ru: "У голубого зелёный, поэтому он едет первым.",
      },
    },
    {
      id: "red",
      ...RED_CAR,
      from: "s",
      to: "n",
      go: 2.4,
      label: { ka: "წითელი", en: "Red", ru: "Красный" },
      caption: {
        ka: "წითელ ავტომობილს წითელთან ერთად მწვანე ისარი უნთია, ამიტომ სხვებს უთმობს.",
        en: "The red car has a red light with a green arrow, so it gives way to others.",
        ru: "У красной машины красный сигнал и зелёная стрелка, поэтому она уступает другим.",
      },
    },
  ],
});
