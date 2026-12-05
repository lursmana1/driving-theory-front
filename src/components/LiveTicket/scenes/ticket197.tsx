import { crossroad } from "../crossroad";
import { Officer } from "../people";
import { TRAM, VAN } from "../vehicles";

/**
 * Ticket 197, copied from its photo: the officer faces left with his right arm forward, so the tram and the yellow minibus come from his left
 * side. The tram wants to turn right, the minibus to the left.
 */
export default crossroad({
  lanes: [84, 80],
  scale: 0.66,
  arms: {
    n: { crosswalk: true },
    e: { crosswalk: true },
    s: { in: 2, crosswalk: true },
    w: { crosswalk: true },
  },
  rails: [{ from: "s", to: "n" }, { from: "n", to: "s" }, { from: "w", to: "e" }],
  surface: <Officer x={560} y={218} facing="w" />,
  vehicles: [
    {
      id: "van",
      ...VAN,
      from: "s",
      to: "w",
      lane: 2,
      go: 0.6,
      mark: "go",
      label: { ka: "ყვითელი", en: "Yellow", ru: "Жёлтый" },
      caption: {
        ka: "ყვითელი მარეგულირებლის მარცხენა გვერდიდან მოდის: ყველა მიმართულება ღიაა.",
        en: "The yellow minibus comes from the officer's left side: it may go in any direction.",
        ru: "Жёлтый едет со стороны левого бока регулировщика: ему можно в любом направлении.",
      },
    },
    {
      id: "tram",
      ...TRAM,
      from: "s",
      to: "e",
      lane: 1,
      stays: true,
      go: 4.6,
      mark: "stop",
      label: { ka: "ტრამვაი", en: "Tram", ru: "Трамвай" },
      caption: {
        ka: "მარცხენა გვერდიდან ტრამვაის მხოლოდ მარცხნივ შეუძლია, მარჯვნივ კი – არა.",
        en: "From the officer's left side a tram may only turn left, not right.",
        ru: "Со стороны левого бока регулировщика трамваю можно только налево, а направо нельзя.",
      },
    },
  ],
});
