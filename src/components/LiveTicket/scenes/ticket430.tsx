import { ART } from "../art";
import { KeeperHouse, LevelCrossing, RailCross, RailwaySign } from "../crossings";
import { roadway } from "../roadway";
import { BLUE_CAR } from "../vehicles";

/** Closed barrier from above; the bar points up, or down into the road from the far side. */
function ClosedBarrier({ x, y, length }: { x: number; y: number; length: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d={`M5 5V${length + 5}`} stroke={ART.shadow} strokeWidth={10} />
      <path d={`M0 0V${length}`} stroke={ART.white} strokeWidth={9} />
      <path d={`M0 0V${length}`} stroke={ART.signRed} strokeWidth={9} strokeDasharray="11 11" />
      <rect x={-12} y={-12} width={24} height={24} rx={3} fill={ART.ink} stroke={ART.kerb} strokeWidth={2} />
    </g>
  );
}

/**
 * Ticket 430, copied from its photo: the blue car stands before a closed level crossing. It reverses away from it and
 * turns back where the crossing is already behind.
 */
export default roadway({
  lane: 84,
  oncoming: 1,
  ours: 1,
  centreY: 246,
  centre: "dashed",
  country: true,
  scale: 0.64,
  trees: [
    [40, 70, 38],
    [150, 92, 32],
    [255, 60, 34],
    [520, 70, 26],
    [60, 480, 30],
    [560, 470, 40],
    [960, 470, 30],
  ],
  surface: <rect y={330} width={1006} height={33} fill={ART.road} />,
  objects: (
    <>
      <LevelCrossing tracks={[770, 840]} top={162} bottom={363} />
      <KeeperHouse x={888} y={16} roof="#8a5a44" edge="#6b4433" />
      <ClosedBarrier x={708} y={390} length={-130} />
      <ClosedBarrier x={902} y={136} length={98} />
      <RailCross x={665} y={456} lamps lit="left" />
      <RailwaySign x={405} y={456} stripes={1} barrier />
      <RailwaySign x={405} y={86} stripes={1} barrier />
    </>
  ),
  vehicles: [
    {
      id: "blue",
      ...BLUE_CAR,
      x: 625,
      y: 288,
      moves: [{ back: [90, [120, -20], [120, 20], 34] }, 8, [49.2, -180]],
      speed: 110,
      blinker: "left",
      go: 1.8,
      still: 3.6,
      mark: "go",
      label: { ka: "უკუსვლა და მობრუნება", en: "Reverse and turn back", ru: "Задний ход и разворот" },
      caption: {
        ka: "რკინიგზის გადასასვლელამდე უკუსვლა და მობრუნება შეგიძლია, თუ ხელს არავის უშლი.",
        en: "Before a level crossing you may reverse and turn back if you are in nobody's way.",
        ru: "Перед железнодорожным переездом можно сдать назад и развернуться, если никому не мешаешь.",
      },
    },
  ],
});
