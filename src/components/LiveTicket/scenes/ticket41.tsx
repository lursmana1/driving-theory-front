import { ART } from "../art";
import { crossroad } from "../crossroad";
import { BLACK_CAR, TRAM, truck } from "../vehicles";

/**
 * Ticket 41, copied from its photo: the main road with the tram tracks runs from us to the far side; the truck comes from the right, the
 * secondary road.
 */
export default crossroad({
  lanes: [62, 76],
  scale: 0.74,
  arms: {
    n: { in: 2, out: 2, sign: "main" },
    e: { crosswalk: true, sign: "giveWay" },
    s: { in: 2, out: 2, crosswalk: true, sign: "main" },
    w: { crosswalk: true },
  },
  main: ["n", "s"],
  rails: [{ from: "s", to: "n" }],
  buildings: [
    [0, 0, 290, 106],
    [712, 0, 294, 106],
  ],
  trees: [
    [300, 148, 20],
    [676, 40, 28],
    [60, 140, 24],
    [200, 140, 24],
    [800, 140, 26],
    [300, 470],
  ],
  // the blue "straight on or left" sign under our main-road sign
  surface: (
    <g transform="translate(661 479)">
      <circle r={21} fill="#1f5fc0" stroke={ART.white} strokeWidth={3} />
      <path d="M4 13V-12M-1 -6L4 -13L9 -6M4 3H-9M-4 -2L-11 3L-4 8" fill="none" stroke={ART.white} strokeWidth={4} />
    </g>
  ),
  vehicles: [
    {
      id: "tram",
      ...TRAM,
      from: "n",
      to: "s",
      go: 0,
      label: { ka: "ტრამვაი", en: "Tram", ru: "Трамвай" },
      caption: {
        ka: "ტრამვაი მთავარ გზაზეა და მსუბუქთანაც უპირატესობა აქვს, ამიტომ პირველი გადის.",
        en: "The tram is on the main road and has priority over the car too, so it goes first.",
        ru: "Трамвай на главной дороге и имеет преимущество и перед легковым, поэтому он первый.",
      },
    },
    {
      id: "car",
      ...BLACK_CAR,
      from: "s",
      to: "w",
      go: 2.4,
      label: { ka: "მსუბუქი", en: "Car", ru: "Легковой" },
      caption: {
        ka: "მსუბუქიც მთავარ გზაზეა, მაგრამ ტრამვაის უთმობს და მის შემდეგ გადის.",
        en: "The car is on the main road too, but it gives way to the tram and goes after it.",
        ru: "Легковой тоже на главной, но уступает трамваю и едет после него.",
      },
    },
    {
      id: "truck",
      ...truck({ cab: "#f0b323" }),
      from: "e",
      to: "w",
      go: 4.8,
      label: { ka: "სატვირთო", en: "Truck", ru: "Грузовик" },
      caption: {
        ka: "სატვირთო მეორეხარისხოვან გზაზეა და ბოლოს გადის.",
        en: "The truck is on the secondary road and goes last.",
        ru: "Грузовик на второстепенной дороге и едет последним.",
      },
    },
  ],
});
