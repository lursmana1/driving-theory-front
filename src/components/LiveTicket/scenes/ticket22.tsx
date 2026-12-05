import { crossroad } from "../crossroad";
import { BLUE_CAR, VAN } from "../vehicles";

/**
 * Ticket 22, copied from its photo: our light is green, the minibus on the left has red with the green arrow to the right. The blue car (us)
 * turns back, the minibus turns right into the same lane.
 */
export default crossroad({
  lanes: [84, 76],
  scale: 0.7,
  arms: {
    n: { centre: "dashed", crosswalk: true },
    e: { centre: "solid", crosswalk: true },
    s: { centre: "solid", crosswalk: true, light: "green", sign: "main" },
    w: { centre: "solid", crosswalk: true, light: "redRight" },
  },
  buildings: [
    [0, 0, 300, 100],
    [700, 0, 306, 90],
  ],
  trees: [
    [340, 60, 26],
    [660, 60, 26],
    [80, 140, 28],
    [900, 140, 28],
    [860, 450, 32],
  ],
  vehicles: [
    {
      id: "blue",
      ...BLUE_CAR,
      from: "s",
      to: "s",
      go: 0,
      label: { ka: "ლურჯი", en: "Blue", ru: "Синий" },
      caption: {
        ka: "ლურჯს მთავარი მწვანე შუქი უნთია, ამიტომ უპირატესობა მას აქვს.",
        en: "The blue car has the main green light, so it has priority.",
        ru: "У синего горит основной зелёный, поэтому преимущество у него.",
      },
    },
    {
      id: "van",
      ...VAN,
      from: "w",
      to: "s",
      go: 4.6,
      label: { ka: "ყვითელი", en: "Yellow", ru: "Жёлтый" },
      caption: {
        ka: "ყვითელი დამატებითი სექციის ისრით მოძრაობს, ამიტომ ლურჯს უთმობს.",
        en: "The yellow minibus goes on the arrow of the extra section, so it gives way to the blue car.",
        ru: "Жёлтый едет по стрелке дополнительной секции, поэтому уступает синему.",
      },
    },
  ],
});
