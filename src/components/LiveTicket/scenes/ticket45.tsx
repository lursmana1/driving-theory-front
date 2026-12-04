import { crossroad } from "../crossroad";
import { Officer } from "../people";
import { BUS, TRAM, WHITE_CAR } from "../vehicles";

/**
 * Ticket 45, copied from its photo: the officer faces the far road with his right arm forward. Tram 1 comes from his left side, tram 2 and
 * the white car from his chest side, the bus from his right side.
 */
export default crossroad({
  lanes: [62, 84],
  scale: 0.7,
  arms: {
    n: { in: 2, out: 2 },
    e: { crosswalk: true },
    s: { in: 2, out: 2, centre: "double", crosswalk: true, stop: "line" },
    w: {},
  },
  buildings: [
    [0, 0, 270, 80],
    [740, 0, 266, 80],
  ],
  trees: [
    [330, 60, 30],
    [310, 150, 20],
    [690, 60, 26],
    [850, 110, 26],
    [840, 430, 32],
  ],
  surface: <Officer x={592} y={300} facing="n" />,
  vehicles: [
    {
      id: "tram1",
      ...TRAM,
      from: "w",
      to: "n",
      go: 0,
      mark: "go",
      label: { ka: "ტრამვაები", en: "Trams", ru: "Трамваи" },
      caption: {
        ka: "ტრამვაებს შეუძლიათ: მარეგულირებლის მარცხნიდან მარცხნივ, მკერდიდან მარჯვნივ.",
        en: "The trams may go: from the officer's left side to the left, from his chest side to the right.",
        ru: "Трамваям можно: со стороны левого бока регулировщика налево, со стороны груди направо.",
      },
    },
    {
      id: "tram2",
      ...TRAM,
      from: "n",
      to: "w",
      go: 0.4,
    },
    {
      id: "car",
      ...WHITE_CAR,
      from: "n",
      to: "e",
      lane: 2,
      numberRight: true,
      stays: true,
      go: 4.2,
      mark: "stop",
      label: { ka: "მსუბუქი, ავტობუსი", en: "Car, bus", ru: "Легковой, автобус" },
      caption: {
        ka: "მკერდის მხრიდან მხოლოდ მარჯვნივ შეიძლება, მარჯვენა გვერდიდან კი უნდა გაჩერდე.",
        en: "From his chest side you may only turn right, from his right side you may not go at all.",
        ru: "Со стороны груди можно только направо, со стороны правого бока — никуда.",
      },
    },
    {
      id: "bus",
      ...BUS,
      from: "e",
      to: "w",
      stays: true,
      go: 4.2,
    },
  ],
});
