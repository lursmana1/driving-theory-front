import { crossroad } from "../crossroad";
import { Officer } from "../people";
import { BUS, GREY_CAR, TRAM } from "../vehicles";

/**
 * Ticket 15, copied from its photo: the officer faces left with his right arm forward. The grey car comes from his left side, the tram
 * from his chest side, the bus from his right side.
 */
export default crossroad({
  lanes: [60, 78],
  scale: 0.7,
  arms: {
    n: { in: 2, out: 2, centre: "solid", crosswalk: true, sign: "main" },
    e: { crosswalk: true },
    s: { in: 2, out: 2, centre: "double", dividers: "solid", crosswalk: true, stop: "line", sign: "giveWay" },
    w: { crosswalk: true, sign: "main" },
  },
  trees: [
    [60, 80, 34],
    [170, 100, 30],
    [280, 70, 34],
    [700, 60, 30],
    [830, 90, 28],
    [930, 60, 30],
    [760, 430, 32],
  ],
  surface: <Officer x={468} y={180} facing="w" />,
  vehicles: [
    {
      id: "car",
      ...GREY_CAR,
      from: "s",
      to: "w",
      go: 0,
      mark: "go",
      label: { ka: "მსუბუქი", en: "Car", ru: "Легковой" },
      caption: {
        ka: "მსუბუქი მარეგულირებლის მარცხენა გვერდიდან მოდის: ყველა მიმართულება ღიაა.",
        en: "The car comes from the officer's left side: it may go in any direction.",
        ru: "Легковой едет со стороны левого бока регулировщика: ему можно в любом направлении.",
      },
    },
    {
      id: "tram",
      ...TRAM,
      from: "w",
      to: "n",
      stays: true,
      go: 3.4,
      mark: "stop",
      label: { ka: "ტრამვაი, ავტობუსი", en: "Tram, bus", ru: "Трамвай, автобус" },
      caption: {
        ka: "მკერდის მხრიდან მხოლოდ მარჯვნივ შეიძლება, მარჯვენა გვერდიდან კი უნდა გაჩერდე.",
        en: "From his chest side you may only turn right, from his right side you may not go at all.",
        ru: "Со стороны груди можно только направо, со стороны правого бока — никуда.",
      },
    },
    {
      id: "bus",
      ...BUS,
      from: "n",
      to: "s",
      stays: true,
      go: 3.4,
    },
  ],
});
