import { crossroad } from "../crossroad";
import { Officer } from "../people";
import { CYCLE_STREET } from "../placesL";
import { TRAM } from "../vehicles";

/**
 * Ticket 474, copied from its photo: the officer faces us with his right arm forward. The tram comes from his chest side; its track turns
 * both left and right. The same tram shows both ways.
 */
export default crossroad({
  ...CYCLE_STREET,
  scale: 0.7,
  arms: {
    n: { centre: "dashed", crosswalk: true },
    e: { centre: "solid", crosswalk: true },
    s: { centre: "solid", crosswalk: true },
    w: { centre: "solid", crosswalk: true },
  },
  rails: [{ from: "s", to: "w" }],
  surface: <Officer x={545} y={200} facing="s" />,
  vehicles: [
    {
      id: "right",
      ...TRAM,
      copyOf: "right",
      from: "s",
      to: "e",
      go: 1.2,
      mark: "go",
      label: { ka: "მარჯვნივ", en: "Right", ru: "Направо" },
      caption: {
        ka: "ტრამვაი მარეგულირებლის მკერდის მხრიდან მოდის, ამიტომ მხოლოდ მარჯვნივ შეუძლია.",
        en: "The tram comes from the officer's chest side, so it may only turn right.",
        ru: "Трамвай едет со стороны груди регулировщика, поэтому может только направо.",
      },
    },
    {
      id: "left",
      ...TRAM,
      copyOf: "right",
      from: "s",
      to: "w",
      stays: true,
      go: 5,
      mark: "stop",
      label: { ka: "მარცხნივ", en: "Left", ru: "Налево" },
      caption: {
        ka: "მარცხნივ ტრამვაის მხოლოდ მარეგულირებლის მარცხენა გვერდიდან შეუძლია.",
        en: "A tram may turn left only from the officer's left side.",
        ru: "Налево трамваю можно только со стороны левого бока регулировщика.",
      },
    },
  ],
});
