import { crossroad } from "../crossroad";
import { Officer } from "../people";
import { GREY_CAR, TRAM } from "../vehicles";

/**
 * Ticket 203, copied from its photo: the officer faces us with his arm stretched out ahead. The tram in front of him may only turn right, the
 * car on his left may go in any direction (here a U-turn).
 */
export default crossroad({
  lanes: [88, 84],
  scale: 0.74,
  arms: {
    e: { crosswalk: true },
    s: { crosswalk: true },
    w: {},
  },
  centreY: 230,
  buildings: [
    [0, 0, 470, 76],
    [520, 0, 486, 76],
    [830, 400, 176, 142],
  ],
  trees: [
    [120, 110, 22],
    [330, 110, 22],
    [560, 110, 22],
    [800, 110, 22],
    [740, 390, 34],
  ],
  surface: <Officer x={360} y={235} facing="s" />,
  vehicles: [
    {
      id: "tram",
      ...TRAM,
      from: "s",
      to: "e",
      go: 0,
      label: { ka: "ტრამვაი", en: "Tram", ru: "Трамвай" },
      caption: {
        ka: "მარეგულირებელი ორივეს უშვებს, ასეთ დროს კი უპირატესობა ტრამვაის აქვს.",
        en: "The officer lets both go, and then the tram has priority.",
        ru: "Регулировщик пропускает обоих, а в этом случае преимущество у трамвая.",
      },
    },
    {
      id: "car",
      ...GREY_CAR,
      from: "e",
      to: "e",
      go: 3,
      label: { ka: "მსუბუქი", en: "Car", ru: "Легковой" },
      caption: {
        ka: "მობრუნებისას მსუბუქი ტრამვაის გზას კვეთს, ამიტომ მას უთმობს.",
        en: "The car's U-turn crosses the tram's path, so it gives way to the tram.",
        ru: "При развороте легковой пересекает путь трамвая, поэтому уступает ему.",
      },
    },
  ],
});
