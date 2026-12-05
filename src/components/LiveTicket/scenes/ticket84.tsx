import { crossroad } from "../crossroad";
import { BUS, TRAM } from "../vehicles";

/**
 * Ticket 84, copied from its photo: a main-road sign stands on our road, the bus (us) turns left. The tram comes from the right on the
 * secondary road; the far side of the junction has houses and no road.
 */
export default crossroad({
  lanes: [84, 80],
  scale: 0.7,
  arms: {
    e: { centre: "solid" },
    s: { centre: "solid", crosswalk: true, sign: "main" },
    w: { centre: "solid" },
  },
  buildings: [
    [0, 0, 1006, 90],
    [780, 400, 226, 142],
  ],
  trees: [
    [120, 120, 30],
    [300, 120, 28],
    [700, 120, 30],
    [900, 120, 28],
  ],
  vehicles: [
    {
      id: "bus",
      ...BUS,
      from: "s",
      to: "w",
      go: 0,
      label: { ka: "ავტობუსი", en: "Bus", ru: "Автобус" },
      caption: {
        ka: "ავტობუსი მთავარ გზაზე მოძრაობს, ამიტომ პირველი გადის.",
        en: "The bus is on the main road, so it goes first.",
        ru: "Автобус едет по главной дороге, поэтому проезжает первым.",
      },
    },
    {
      id: "tram",
      ...TRAM,
      from: "e",
      to: "w",
      go: 3.6,
      label: { ka: "ტრამვაი", en: "Tram", ru: "Трамвай" },
      caption: {
        ka: "ტრამვაი მეორეხარისხოვან გზაზეა, ამიტომ მთავარი გზიდან მომავალ ავტობუსს უთმობს.",
        en: "The tram is on the secondary road, so it gives way to the bus coming from the main road.",
        ru: "Трамвай на второстепенной дороге, поэтому уступает автобусу с главной.",
      },
    },
  ],
});
