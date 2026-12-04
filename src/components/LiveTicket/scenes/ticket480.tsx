import { LightHead, TramLight } from "../art";
import { crossroad } from "../crossroad";
import { LaneLights } from "../signals";
import { TRAM, WHITE_CAR } from "../vehicles";

/**
 * Ticket 480, copied from its photo: the tram has only the three upper lamps and wants to turn right; the car right of it
 * has green with the arrow to the left and turns left in front of the tram.
 */
export default crossroad({
  lanes: [64, 72],
  scale: 0.7,
  centreY: 225,
  arms: {
    n: { in: 2, out: 2, dividers: "none", crosswalk: true },
    e: { crosswalk: true },
    s: { in: 2, out: 2, dividers: "none", crosswalk: true },
    w: { crosswalk: true },
  },
  rails: [
    { from: "s", to: "n" },
    { from: "n", to: "s" },
  ],
  buildings: [
    [0, 0, 300, 78],
    [710, 0, 296, 78],
  ],
  trees: [
    [340, 60, 24],
    [80, 420, 30],
    [220, 470, 26],
  ],
  surface: (
    <LaneLights
      x={690}
      y={332}
      lanes={[
        {
          light: <TramLight top={[true, true, true]} bottom={false} />,
          art: TRAM.art,
        },
        {
          light: <LightHead green section={{ side: "left", lit: "left" }} />,
          art: WHITE_CAR.art,
        },
      ]}
    />
  ),
  vehicles: [
    {
      id: "car",
      ...WHITE_CAR,
      from: "s",
      to: "w",
      lane: 2,
      numberRight: true,
      go: 1.8,
      mark: "go",
      label: { ka: "მსუბუქი", en: "Car", ru: "Легковой" },
      caption: {
        ka: "მსუბუქს მწვანესთან ერთად მარცხენა ისარი უნთია: მარცხნივ უხვევს.",
        en: "The car has green with the arrow to the left: it turns left.",
        ru: "У легкового зелёный и стрелка налево: он поворачивает налево.",
      },
    },
    {
      id: "tram",
      ...TRAM,
      from: "s",
      to: "e",
      stays: true,
      go: 6,
      mark: "stop",
      label: { ka: "ტრამვაი", en: "Tram", ru: "Трамвай" },
      caption: {
        ka: "ტრამვაის მხოლოდ სამი ზედა სიგნალი უნთია: მისთვის მოძრაობა აკრძალულია.",
        en: "Only the three upper lamps of the tram's light are lit: it may not go.",
        ru: "У трамвая горят только три верхних сигнала: ему ехать нельзя.",
      },
    },
  ],
});
