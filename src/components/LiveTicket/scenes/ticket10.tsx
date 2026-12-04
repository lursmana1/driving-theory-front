import { ART } from "../art";
import { beside, ROLL, withWrongWay } from "../freeform";
import { entryLane, exitLane, INNER, ring, roundabout } from "../roundabout";
import { WHITE_CAR } from "../vehicles";

const start = beside(entryLane("se", 312 + ROLL), -20);

/**
 * Ticket 10, copied from its photo: sign 4.3 before the ring and a painted divider on our road. B goes round the island, A
 * turns left before it. The same car shows both ways.
 */
export default withWrongWay(
  roundabout({
    scale: 0.6,
    plainRing: true,
    objects: (
      <g fill="none" stroke={ART.marking} strokeWidth={5}>
        <g transform="translate(430 206) rotate(65)">
          <path d="M238 0L262 -11H460V11H262Z" fill={ART.road} />
          <path d="M214 -54H460" strokeDasharray="30 22" />
        </g>
        {/* the right lane leaves by the first road */}
        <path d="M562 318Q562 226 660 192" strokeDasharray="30 22" />
      </g>
    ),
    vehicles: [
      {
        id: "b",
        ...WHITE_CAR,
        copyOf: "b",
        lines: [start, ring(INNER, 30), ring(INNER, -60), ring(INNER, -150), ring(INNER, -235), exitLane("se", 44)],
        radii: [60, INNER, INNER, INNER, 60],
        blinker: "left",
        go: 1.8,
        mark: "go",
        label: { ka: "კუნძულის შემოვლით (B)", en: "Round the island (B)", ru: "Вокруг островка (B)" },
        caption: {
          ka: "B: ნიშანი წრიულ მოძრაობას გიჩვენებს, ამიტომ კუნძულს შემოუარე და ისე მობრუნდი.",
          en: "B: the sign shows a roundabout, so go round the island to turn back.",
          ru: "B: знак показывает круговое движение, поэтому разворачивайся вокруг островка.",
        },
      },
      {
        id: "a",
        ...WHITE_CAR,
        copyOf: "b",
        lines: [start, ring(INNER, 30)],
        radii: [60],
        stays: true,
        numberRight: true,
        go: 10,
        mark: "stop",
        label: { ka: "კუნძულამდე (A)", en: "Before the island (A)", ru: "До островка (A)" },
        caption: {
          ka: "A: კუნძულამდე მობრუნება აკრძალულია, რადგან წრიულ მოძრაობას ეწინააღმდეგება.",
          en: "A: turning back before the island is forbidden: it goes against the roundabout.",
          ru: "A: разворот до островка запрещён: это против кругового движения.",
        },
      },
    ],
  }),
  "a",
  [106, [40, -180], 100],
);
