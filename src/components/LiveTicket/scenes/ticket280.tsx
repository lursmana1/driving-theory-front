import { ART } from "../art";
import { Crosswalk } from "../crossings";
import { MAN_DARK, WOMAN_ORANGE } from "../people";
import { roadway } from "../roadway";
import { BLUE_CAR, truck } from "../vehicles";

/**
 * Ticket 280, copied from its photo: the truck comes to a crosswalk that people are stepping onto, the blue car behind it wants to overtake.
 * The photo looks at them from the front.
 */
export default roadway({
  lane: 74,
  oncoming: 0,
  ours: 3,
  centreY: 160,
  scale: 0.62,
  surface: (
    <>
      <rect x={700} y={163} width={170} height={216} fill={ART.marking} opacity={0.12} />
      <Crosswalk x={640} top={160} bottom={382} />
    </>
  ),
  markings: <path d="M6 234H596M6 308H596M684 234H1006M684 308H1006" strokeDasharray="30 22" />,
  trees: [
    [90, 100, 24],
    [230, 100, 24],
    [370, 100, 24],
    [510, 100, 24],
    [790, 100, 24],
    [930, 100, 24],
    [90, 440, 24],
    [230, 440, 24],
    [370, 440, 24],
    [510, 440, 24],
    [790, 440, 24],
    [930, 440, 24],
  ],
  vehicles: [
    {
      id: "blue",
      ...BLUE_CAR,
      x: 170,
      y: 345,
      follows: "truck",
      forbidden: [[180, 450, 271]],
      go: 0,
      still: 3,
      mark: "stop",
      label: { ka: "ლურჯი", en: "Blue", ru: "Синий" },
      caption: {
        ka: "გადასასვლელზე ქვეითები არიან: იქ გასწრება აკრძალულია, ლურჯი უკან ჩერდება.",
        en: "There are people on the crosswalk: overtaking there is forbidden, so blue stops behind.",
        ru: "На переходе пешеходы: обгон там запрещён, поэтому синий останавливается сзади.",
      },
    },
    {
      id: "truck",
      ...truck({ cab: "#f0a81e", bed: "#4b3a33", inside: "#33373d" }),
      x: 330,
      y: 345,
      traffic: true,
      cruise: 90,
      speed: 130,
      pause: { x: 516, until: 6.2 },
      go: 0.3,
    },
    { id: "orange", ...WOMAN_ORANGE, x: 628, y: 412, to: 128, across: true, onFoot: true, traffic: true },
    { id: "man", ...MAN_DARK, x: 656, y: 130, to: 414, across: true, onFoot: true, traffic: true },
  ],
});
