import { ART } from "../art";
import { crossroad } from "../crossroad";
import { LIGHT_BLUE_CAR, truck, VAN } from "../vehicles";

/**
 * Ticket 29, copied from its photo: a heap of earth blocks our lane, and the sign on it gives priority to oncoming traffic. The truck comes
 * from a side road with a give-way sign.
 */
export default crossroad({
  lanes: [84, 78],
  scale: 0.72,
  arms: {
    n: { centre: "dashed" },
    s: { centre: "dashed" },
    w: { sign: "giveWay" },
  },
  centreY: 292,
  grass: [
    [0, 0, 380, 190],
    [0, 400, 380, 142],
    [610, 0, 396, 542],
  ],
  trees: [
    [80, 70, 34],
    [190, 110, 28],
    [300, 50, 26],
    [760, 90, 30],
    [900, 300, 32],
  ],
  surface: (
    <g transform="translate(550 205)">
      <path d="M-38 34Q-46 0 -30 -40Q0 -58 32 -42Q44 0 36 38Q0 56 -38 34Z" fill="#6d5640" />
      <path d="M-22 18Q-28 -6 -14 -28Q6 -38 20 -24Q28 4 18 22Q0 32 -22 18Z" fill="#86694c" />
      <circle cx={-2} cy={-4} r={9} fill="#9a7c5c" />
      <g transform="translate(2 44)">
        <circle cx={-24} r={14} fill="#1f5fc0" stroke={ART.white} strokeWidth={2} />
        <path d="M-18 -6L-29 5M-30 -3V6H-21" fill="none" stroke={ART.white} strokeWidth={3} />
        <circle cx={8} r={14} fill={ART.white} stroke={ART.signRed} strokeWidth={4} />
        <path d="M4 8V-6M1 -3L4 -7L7 -3" fill="none" stroke={ART.signRed} strokeWidth={2.5} />
        <path d="M12 -8V6M9 3L12 7L15 3" fill="none" stroke={ART.ink} strokeWidth={2.5} />
      </g>
    </g>
  ),
  vehicles: [
    {
      id: "yellow",
      ...VAN,
      from: "n",
      to: "s",
      go: 0,
      label: { ka: "ყვითელი", en: "Yellow", ru: "Жёлтый" },
      caption: {
        ka: "დაბრკოლება ლურჯის მხარესაა, ამიტომ ის შემხვედრ ყვითელს უთმობს.",
        en: "The obstacle is on the blue car's side, so it gives way to the oncoming yellow one.",
        ru: "Препятствие на стороне синего, поэтому он уступает встречному жёлтому.",
      },
    },
    {
      id: "blue",
      ...LIGHT_BLUE_CAR,
      from: "s",
      to: "n",
      shifts: [[-200, -25, -84], [165, 325, 0]],
      ahead: -62,
      go: 2.6,
      label: { ka: "ლურჯი", en: "Blue", ru: "Синий" },
      caption: {
        ka: "ლურჯი მთავარ გზაზე მიდის, ამიტომ სატვირთო მასაც ატარებს.",
        en: "The blue car is on the main road, so the truck lets it pass as well.",
        ru: "Синий едет по главной дороге, поэтому грузовик пропускает и его.",
      },
    },
    {
      id: "truck",
      ...truck({ cab: "#d6343a", bed: "#b9c0c8", inside: "#98a1ab", box: true }),
      from: "w",
      to: "s",
      go: 5.4,
      label: { ka: "სატვირთო", en: "Truck", ru: "Грузовик" },
      caption: {
        ka: "სატვირთოს წინ „დაუთმე გზა“ დგას, ამიტომ მთავარ გზაზე ბოლოს გამოდის.",
        en: "The truck has a give-way sign, so it is the last to enter the main road.",
        ru: "Перед грузовиком знак «Уступите дорогу», поэтому он выезжает последним.",
      },
    },
  ],
});
