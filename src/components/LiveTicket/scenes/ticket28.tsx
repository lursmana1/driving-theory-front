import { crossroad } from "../crossroad";
import { CYCLE_STREET } from "../placesL";
import { BUS, WHITE_CAR } from "../vehicles";

/**
 * Ticket 28, copied from its photo: main-road signs on the left and right roads, a give-way sign on ours. The bus comes from the left on
 * the main road and turns left; the white car (us) drives straight on from the secondary road.
 */
export default crossroad({
  ...CYCLE_STREET,
  scale: 0.8,
  arms: {
    n: { centre: "dashed", crosswalk: true, sign: "giveWay" },
    e: { centre: "solid", crosswalk: true, sign: "main" },
    s: { centre: "solid", crosswalk: true, sign: "giveWay" },
    w: { centre: "solid", crosswalk: true, sign: "main" },
  },
  main: ["w", "e"],
  vehicles: [
    {
      id: "bus",
      ...BUS,
      from: "w",
      to: "n",
      go: 0,
      label: { ka: "ავტობუსი", en: "Bus", ru: "Автобус" },
      caption: {
        ka: "ავტობუსი მთავარ გზაზე მოძრაობს, ამიტომ პირველი გადის.",
        en: "The bus is on the main road, so it goes first.",
        ru: "Автобус едет по главной дороге, поэтому проезжает первым.",
      },
    },
    {
      id: "car",
      ...WHITE_CAR,
      from: "s",
      to: "n",
      go: 3.4,
      label: { ka: "მსუბუქი", en: "Car", ru: "Легковой" },
      caption: {
        ka: "მსუბუქი მეორეხარისხოვან გზაზეა, ამიტომ მთავარი გზიდან მომავალ ავტობუსს უთმობს.",
        en: "The car is on the secondary road, so it gives way to the bus coming from the main road.",
        ru: "Легковой на второстепенной дороге, поэтому уступает автобусу с главной.",
      },
    },
  ],
});
