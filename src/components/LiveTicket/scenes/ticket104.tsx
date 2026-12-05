import { crossroad } from "../crossroad";
import { BUS, WHITE_CAR } from "../vehicles";

/**
 * Ticket 104, copied from its photo: both lights are green. The bus comes towards us and turns left (to its left), the white car (us) drives
 * straight on.
 */
export default crossroad({
  lanes: [84, 76],
  scale: 0.7,
  arms: {
    n: { centre: "solid", light: "green" },
    e: { centre: "solid", crosswalk: true },
    s: { centre: "solid", crosswalk: true, light: "green", sign: "giveWay" },
  },
  grass: [
    [0, 0, 380, 150],
    [620, 0, 386, 150],
    [620, 360, 386, 182],
  ],
  trees: [
    [80, 60, 30],
    [250, 40, 28],
    [700, 60, 30],
    [900, 50, 28],
    [800, 460, 30],
  ],
  vehicles: [
    {
      id: "car",
      ...WHITE_CAR,
      from: "s",
      to: "n",
      go: 0,
      label: { ka: "მსუბუქი", en: "Car", ru: "Легковой" },
      caption: {
        ka: "მსუბუქი მწვანეზე პირდაპირ მიდის, ამიტომ უპირატესობა მას აქვს.",
        en: "The car goes straight on at green, so it has priority.",
        ru: "Легковой едет на зелёный прямо, поэтому преимущество у него.",
      },
    },
    {
      id: "bus",
      ...BUS,
      from: "n",
      to: "e",
      go: 2.6,
      label: { ka: "ავტობუსი", en: "Bus", ru: "Автобус" },
      caption: {
        ka: "მწვანეზე მარცხნივ მოხვევისას ავტობუსი უთმობს შემხვედრს, რომელიც პირდაპირ მიდის.",
        en: "Turning left at green, the bus gives way to oncoming traffic going straight on.",
        ru: "Поворачивая налево на зелёный, автобус уступает встречному, едущему прямо.",
      },
    },
  ],
});
