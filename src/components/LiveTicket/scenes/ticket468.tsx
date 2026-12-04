import { ART } from "../art";
import { WarningSign } from "../roadside";
import { roadway } from "../roadway";
import { BLACK_CAR } from "../vehicles";

const ROCK = "#6f6a62";

/**
 * Ticket 468, copied from its photo: a road tunnel with its sign, seen without its roof. The black car is already inside, so
 * it may not turn back and drives on.
 */
export default roadway({
  lane: 88,
  oncoming: 1,
  ours: 1,
  centreY: 246,
  centre: "dashed",
  scale: 0.68,
  surface: <rect x={250} y={158} width={766} height={176} fill="#b4622c" opacity={0.55} />,
  objects: (
    <>
      {[
        [-10, 152],
        [340, 220],
      ].map(([y, height]) => (
        <g key={y}>
          <rect x={236} y={y} width={780} height={height} fill={ROCK} />
          <path
            d={`M330 ${y + 40}l40 26l50 -18M520 ${y + 88}l46 -24l38 30M700 ${y + 46}l50 22l34 -24M880 ${y + 92}l40 -26l44 20`}
            fill="none"
            stroke="#5b564f"
            strokeWidth={5}
          />
        </g>
      ))}
      <path d="M250 152H1010M250 340H1010" stroke="#d98a4a" strokeWidth={14} />
      <g strokeWidth={30}>
        <path d="M236 -10V56M236 436V560" stroke="#3f9d72" />
        <path d="M236 56V158M236 334V436" stroke={ART.signRed} />
      </g>
      <WarningSign x={120} y={420}>
        <path d="M-25 26V8Q-25 -13 0 -13Q25 -13 25 8V26H13V14Q13 2 0 2Q-13 2 -13 14V26Z" fill={ART.ink} />
      </WarningSign>
    </>
  ),
  vehicles: [
    {
      id: "black",
      ...BLACK_CAR,
      x: 400,
      y: 290,
      wrongMoves: [80, [44, -180], 110],
      go: 3.2,
      still: 1.6,
      mark: "stop",
      label: { ka: "მობრუნება", en: "U-turn", ru: "Разворот" },
      caption: {
        ka: "ნიშნით აღნიშნულ გვირაბში მობრუნებაც აკრძალულია და უკუსვლაც.",
        en: "In a tunnel marked with this sign, both turning back and reversing are forbidden.",
        ru: "В тоннеле, обозначенном знаком, запрещены и разворот, и задний ход.",
      },
    },
  ],
});
