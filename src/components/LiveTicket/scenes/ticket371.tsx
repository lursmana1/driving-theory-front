import { ART } from "../art";
import { Distance, WarningSign } from "../roadside";
import { roadway } from "../roadway";
import { WHITE_CAR } from "../vehicles";

/**
 * Ticket 371, copied from its photo: a country road before a double bend. Behind it the road can't be seen (hatched), only
 * 90 m are visible, so the car may not turn back and drives on.
 */
export default roadway({
  lane: 78,
  oncoming: 1,
  ours: 1,
  centreY: 190,
  centre: "dashed",
  country: true,
  scale: 0.68,
  bend: { x: 560, r: 200, sweep: 75 },
  hiddenFrom: 650,
  trees: [
    [60, 40, 32],
    [190, 48, 28],
    [320, 38, 34],
    [460, 50, 30],
    [880, 70, 40],
    [950, 180, 34],
    [420, 450, 44],
    [520, 400, 46],
    [600, 480, 48],
    [510, 500, 40],
    [330, 490, 34],
  ],
  objects: (
    <>
      <WarningSign x={130} y={388}>
        <path d="M-13 28V-2L11 14V-4" fill="none" stroke={ART.ink} strokeWidth={7} />
        <path d="M11 -18L20 -3H2Z" fill={ART.ink} />
      </WarningSign>
      <g transform="translate(130 464)">
        <rect x={-58} y={-20} width={116} height={40} rx={3} fill={ART.white} stroke={ART.ink} strokeWidth={2} />
        <path d="M-46 14V-10M-52 -4L-46 -12L-40 -4M46 14V-10M40 -4L46 -12L52 -4" fill="none" stroke={ART.ink} strokeWidth={4} />
        <text y={9} textAnchor="middle" fontSize={25} fontWeight={700} fill={ART.ink}>
          250 m
        </text>
      </g>
      <Distance from={262} to={620} y={296} text="90 m" />
    </>
  ),
  vehicles: [
    {
      id: "car",
      ...WHITE_CAR,
      x: 220,
      y: 229,
      wrongMoves: [70, [39, -180], 80],
      go: 3.2,
      still: 1.6,
      mark: "stop",
      label: { ka: "მობრუნება", en: "U-turn", ru: "Разворот" },
      caption: {
        ka: "ხილვადობა 100 მეტრზე ნაკლებია, ამიტომ აქ მობრუნება აკრძალულია.",
        en: "You can see less than 100 m of the road, so turning back here is forbidden.",
        ru: "Видимость меньше 100 метров, поэтому разворот здесь запрещён.",
      },
    },
  ],
});
