import { KeeperHouse, LevelCrossing, OpenBarrier, RailSignal, StopHere, stopped } from "../crossings";
import { treeRow } from "../placesC";
import { roadway } from "../roadway";
import { WHITE_CAR } from "../vehicles";

/** Ticket 416, copied from its photo: the barrier is open, but the lamp is red. No stop line and no STOP sign, so the light is the place to stop. */
export default stopped(
  roadway({
    lane: 74,
    oncoming: 1,
    ours: 1,
    centreY: 226,
    country: true,
    scale: 0.66,
    markings: <path d="M6 226H420M460 226H630M860 226H1006" strokeDasharray="30 22" />,
    trees: [[70, 440, 40], [180, 490, 32], ...treeRow(50, 830)],
    objects: (
      <>
        <LevelCrossing tracks={[740, 814]} top={152} bottom={300} />
        <KeeperHouse x={440} y={420} />
        <RailSignal x={632} y={446} tracks={2} red="right" />
        <StopHere x={632} top={230} bottom={300} dashed />
        <OpenBarrier x={676} y={326} />
        <OpenBarrier x={882} y={126} up />
      </>
    ),
    vehicles: [
      {
        id: "white",
        ...WHITE_CAR,
        x: 160,
        y: 263,
        speed: 165,
        haltsAt: 574,
        go: 0,
        still: 4.8,
        mark: "go",
        label: { ka: "შუქნიშანთან", en: "At the light", ru: "У светофора" },
        caption: {
          ka: "შლაგბაუმი აწეულია, მაგრამ წითელი სიგნალი გასვლას კრძალავს: გაჩერდი შუქნიშანთან.",
          en: "The barrier is open, but the red light forbids crossing: stop at the light.",
          ru: "Шлагбаум открыт, но красный сигнал запрещает проезд: остановись у светофора.",
        },
      },
    ],
  }),
  "white",
  780,
);
