import { crossroad } from "../crossroad";
import { Officer } from "../people";
import { GREY_CAR, SIDECAR, TRAM } from "../vehicles";

/**
 * Ticket 198, copied from its photo: the officer points his right arm forward and stands with his left side to us. From there a tram
 * may only turn left; the motorcycle and the car may go anywhere.
 */
export default crossroad({
  lanes: [62, 60],
  centreY: 200,
  scale: 0.6,
  arms: {
    n: { in: 1, out: 3, crosswalk: true, dividers: "none" },
    e: { in: 2, out: 2, crosswalk: true, dividers: "none" },
    s: { in: 3, out: 1, crosswalk: true, dividers: "none" },
    w: { in: 2, out: 2, crosswalk: true, dividers: "none" },
  },
  trees: [[70, 70, 30], [190, 60, 26], [330, 80, 30], [60, 470, 30], [300, 440, 34], [820, 70, 26], [930, 60, 30]],
  surface: <Officer x={545} y={128} facing="w" />,
  vehicles: [
    {
      id: "motorcycle",
      ...SIDECAR,
      from: "s",
      to: "w",
      lane: 2,
      go: 0.6,
      mark: "go",
      label: { ka: "მოტოციკლი, ავტომობილი", en: "Motorcycle, car", ru: "Мотоцикл, автомобиль" },
      caption: {
        ka: "მარეგულირებლის მარცხენა გვერდიდან მათ ყველა მიმართულებით შეუძლიათ მოძრაობა.",
        en: "Coming from the officer's left side, they may go in any direction.",
        ru: "Со стороны левого бока регулировщика им можно ехать в любом направлении.",
      },
    },
    { id: "car", ...GREY_CAR, from: "s", to: "n", lane: 3, numberRight: true, go: 0.6 },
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
        ka: "ტრამვაის ამ მხრიდან მხოლოდ მარცხნივ შეუძლია მოძრაობა, მარჯვნივ კი – არა.",
        en: "From this side a tram may only turn left, not right.",
        ru: "Трамваю с этой стороны можно только налево, а направо нельзя.",
      },
    },
  ],
});
