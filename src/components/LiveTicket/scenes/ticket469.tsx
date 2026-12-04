import { ART } from "../art";
import { uTurn, withRedRoute } from "../placesC";
import { roadway } from "../roadway";
import { WHITE_CAR } from "../vehicles";

const LAMPS = Array.from({ length: 12 }, (_, i) => 30 + i * 86);

/** Ticket 469, copied from its photo: a tunnel with one lane each way. Nobody may turn back in it. */
export default withRedRoute(
  roadway({
    lane: 96,
    oncoming: 1,
    ours: 1,
    centreY: 271,
    centre: "dashed",
    scale: 0.74,
    objects: (
      <>
        {/* the vault, cut open above the road */}
        <rect y={-10} width={1006} height={160} fill="#6b3f1d" />
        <rect y={392} width={1006} height={160} fill="#6b3f1d" />
        <path d="M0 96H1006M0 446H1006" stroke="#8a5527" strokeWidth={70} />
        <path d="M0 154H1006M0 388H1006" stroke="#3a2412" strokeWidth={10} />
        {LAMPS.map((x) => (
          <g key={x} fill="#ffd98a">
            <rect x={x} y={124} width={34} height={8} rx={4} />
            <rect x={x} y={410} width={34} height={8} rx={4} />
          </g>
        ))}
        <rect y={160} width={1006} height={222} fill={ART.blinker} opacity={0.06} />
      </>
    ),
    vehicles: [
      {
        id: "white",
        ...WHITE_CAR,
        x: 330,
        y: 319,
        go: 2.4,
        still: 1.8,
        mark: "stop",
        label: { ka: "მობრუნება", en: "Turning back", ru: "Разворот" },
        caption: {
          ka: "გვირაბში მობრუნება აკრძალულია, ამიტომ თეთრი პირდაპირ მიდის.",
          en: "Turning back in a tunnel is forbidden, so the white car drives straight on.",
          ru: "В тоннеле разворот запрещён, поэтому белый едет прямо.",
        },
      },
    ],
  }),
  "white",
  uTurn({ x: 330, y: 319, turnAt: 500, r: 48, back: 230 }),
);
