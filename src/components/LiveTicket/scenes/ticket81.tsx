import { ART } from "../art";
import { crossroad } from "../crossroad";
import { RED_CAR, WHITE_CAR } from "../vehicles";

/**
 * Ticket 81, copied from its photo: snow covers the road and the signs, so nobody can tell which road is the main one
 * and everyone gives way to the right.
 */
export default crossroad({
  lanes: [80, 76],
  scale: 0.8,
  arms: { n: {}, e: {}, s: {}, w: {} },
  buildings: [[640, 40, 130, 80]],
  trees: [
    [80, 60, 30],
    [200, 110, 24],
    [120, 460, 30],
  ],
  surface: (
    <g fill={ART.white}>
      <g opacity={0.82}>
        <rect width={400} height={176} />
        <rect x={606} width={400} height={176} />
        <rect y={366} width={400} height={176} />
        <rect x={606} y={366} width={400} height={176} />
      </g>
      <g opacity={0.42}>
        <path d="M430 0H470Q455 90 478 190Q520 260 470 350Q450 440 474 542H426V0Z" />
        <path d="M576 0H530Q545 100 524 200Q560 280 532 360Q548 450 528 542H580V0Z" />
        <path d="M0 202H410V232Q300 250 200 228Q100 214 0 236ZM1006 338H600V306Q700 292 820 312Q920 326 1006 304Z" />
      </g>
      {/* the sign, under snow */}
      <path d="M640 372L664 414H616Z" stroke={ART.pavement} strokeWidth={5} strokeLinejoin="round" />
    </g>
  ),
  vehicles: [
    {
      id: "red",
      ...RED_CAR,
      from: "e",
      to: "w",
      go: 0,
      label: { ka: "წითელი", en: "Red", ru: "Красный" },
      caption: {
        ka: "თოვლში მთავარი გზა არ ჩანს, ამიტომ გადის ის, ვინც მარჯვნიდანაა: წითელი.",
        en: "Snow hides which road is the main one, so the car from the right goes first: the red one.",
        ru: "Под снегом не видно, какая дорога главная, поэтому первым едет тот, кто справа: красный.",
      },
    },
    {
      id: "white",
      ...WHITE_CAR,
      from: "s",
      to: "n",
      go: 2.4,
      label: { ka: "თეთრი", en: "White", ru: "Белый" },
      caption: {
        ka: "თეთრს მარჯვნივ წითელი ჰყავდა, ამიტომ მას დაუთმო და შემდეგ გადის.",
        en: "The red car was on the white one's right, so the white one gave way and goes after it.",
        ru: "Справа от белого был красный, поэтому белый уступил и едет после него.",
      },
    },
  ],
});
