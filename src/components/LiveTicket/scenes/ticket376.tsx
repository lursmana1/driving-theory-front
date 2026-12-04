import { ART } from "../art";
import { Crosswalk, SideRoad } from "../crossings";
import { BusStopSign, Person, Shelter } from "../roadside";
import { roadway } from "../roadway";
import { WHITE_CAR } from "../vehicles";

/** Signs 5.19.1 and 5.19.2. */
function CrosswalkSign({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-24} y={-24} width={48} height={48} rx={4} fill="#1f5fc0" stroke={ART.white} strokeWidth={2.5} />
      <path d="M0 -19L20 17H-20Z" fill={ART.white} />
      <circle cx={1} cy={-8} r={3.5} fill={ART.ink} />
      <path d="M1 -4V5M1 5L-5 14M1 5L6 14M-5 2L1 -2L7 3" fill="none" stroke={ART.ink} strokeWidth={3} />
    </g>
  );
}

const CAR = { ...WHITE_CAR, x: 150, y: 291, go: 5.4 };

/**
 * Ticket 376, copied from its photo: a country road with a bus stop (A) and a crosswalk behind it (B). The car may turn back at
 * neither and drives on.
 */
export default roadway({
  lane: 90,
  oncoming: 1,
  ours: 1,
  centreY: 246,
  centre: "dashed",
  country: true,
  bay: [180, 520],
  scale: 0.68,
  trees: [
    [50, 62, 40],
    [150, 50, 36],
    [260, 66, 42],
    [375, 52, 38],
    [490, 64, 42],
    [600, 54, 36],
    [850, 60, 42],
    [960, 52, 38],
    [80, 470, 34],
    [600, 470, 32],
    [970, 450, 34],
  ],
  surface: (
    <>
      <path d="M170 336L230 376H470L530 336Z" fill="#a89c80" />
      <SideRoad x={850} edge={336} width={70} fill="#a89c80" />
    </>
  ),
  objects: (
    <>
      <Crosswalk x={716} top={156} bottom={336} />
      <CrosswalkSign x={650} y={396} />
      <CrosswalkSign x={780} y={110} />
      <Shelter x={280} y={404} tiled />
      <BusStopSign x={230} y={430} />
      <Person x={330} y={388} shirt="#d9dee3" />
      <Person x={360} y={388} shirt="#3d4450" />
    </>
  ),
  vehicles: [
    {
      id: "a",
      ...CAR,
      copyOf: "a",
      wrongMoves: [200, [45, -180], 90],
      shownFrom: 0,
      still: 1.6,
      mark: "stop",
      label: { ka: "გაჩერება (A)", en: "Bus stop (A)", ru: "Остановка (A)" },
      caption: {
        ka: "A: იქ, სადაც ავტობუსის გაჩერებაა, მობრუნება აკრძალულია.",
        en: "A: turning back is forbidden where there is a bus stop.",
        ru: "A: там, где находится остановка автобуса, разворот запрещён.",
      },
    },
    {
      id: "b",
      ...CAR,
      // the same car once more, for its second number and red route
      art: null,
      copyOf: "a",
      wrongMoves: [540, [45, -180], 120],
      numberRight: true,
      shownFrom: 2.9,
      still: 4,
      mark: "stop",
      label: { ka: "გადასასვლელი (B)", en: "Crosswalk (B)", ru: "Переход (B)" },
      caption: {
        ka: "B: მობრუნება ქვეითთა გადასასვლელზეც აკრძალულია, ამიტომ მძღოლი პირდაპირ მიდის.",
        en: "B: it is forbidden on a crosswalk too, so the driver goes straight on.",
        ru: "B: на пешеходном переходе разворот тоже запрещён, поэтому водитель едет прямо.",
      },
    },
  ],
});
