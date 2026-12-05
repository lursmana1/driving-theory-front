import { crossroad } from "../crossroad";
import { TRAM, YELLOW_CAR, truck } from "../vehicles";

/**
 * Ticket 101, copied from its photo: give-way signs on our road and the far one, so the yellow car crosses on the main road. The tram and the
 * truck are both on the secondary road, where the tram has priority.
 */
export default crossroad({
  lanes: [62, 72],
  scale: 0.7,
  arms: {
    n: { in: 2, out: 2, sign: "giveWay" },
    e: { crosswalk: true, sign: "main" },
    s: { in: 2, out: 2, sign: "giveWay" },
    w: { crosswalk: true, sign: "main" },
  },
  main: ["w", "e"],
  mainStep: 0,
  rails: [{ from: "s", to: "n" }],
  trees: [
    [60, 60, 30],
    [180, 70, 30],
    [300, 60, 30],
    [700, 60, 30],
    [820, 70, 30],
    [940, 60, 30],
    [120, 460, 30],
    [880, 460, 30],
  ],
  vehicles: [
    {
      id: "yellow",
      ...YELLOW_CAR,
      from: "w",
      to: "e",
      go: 0,
      label: { ka: "ყვითელი", en: "Yellow", ru: "Жёлтый" },
      caption: {
        ka: "ყვითელი მთავარ გზაზეა, ამიტომ არავის უთმობს და პირველი გადის.",
        en: "The yellow car is on the main road, so it gives way to no one and goes first.",
        ru: "Жёлтый на главной дороге, поэтому никому не уступает и едет первым.",
      },
    },
    {
      id: "tram",
      ...TRAM,
      from: "n",
      to: "s",
      go: 2.6,
      label: { ka: "ტრამვაი", en: "Tram", ru: "Трамвай" },
      caption: {
        ka: "ტრამვაი მეორეხარისხოვან გზაზეა, მაგრამ სატვირთოსთან უპირატესობა აქვს.",
        en: "The tram is on the secondary road, but it has priority over the truck.",
        ru: "Трамвай на второстепенной, но перед грузовиком у него преимущество.",
      },
    },
    {
      id: "truck",
      ...truck({ cab: "#2f6fc4", bed: "#59636e", inside: "#3f4851" }),
      from: "s",
      to: "w",
      go: 5.4,
      label: { ka: "სატვირთო", en: "Truck", ru: "Грузовик" },
      caption: {
        ka: "სატვირთო მეორეხარისხოვან გზაზეა და მარცხნივ უხვევს: ორივეს უთმობს.",
        en: "The truck is on the secondary road and turns left: it gives way to both.",
        ru: "Грузовик на второстепенной и поворачивает налево: уступает обоим.",
      },
    },
  ],
});
