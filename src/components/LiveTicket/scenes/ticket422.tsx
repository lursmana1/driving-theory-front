import { KeeperHouse, LevelCrossing, RailSignal, SideRoad, StopHere, stopped } from "../crossings";
import { ClosedBarrier, treeRow } from "../placesC";
import { roadway } from "../roadway";
import { RED_CAR } from "../vehicles";

/** Ticket 422, copied from its photo: the half barriers are closed, the lamp flashes yellow. No stop line, so the light is the place to stop. */
export default stopped(
  roadway({
    lane: 74,
    oncoming: 1,
    ours: 1,
    centreY: 226,
    country: true,
    scale: 0.66,
    surface: (
      <>
        <SideRoad x={300} edge={300} width={110} />
        <SideRoad x={300} edge={152} width={110} up />
      </>
    ),
    markings: <path d="M6 226H630M830 226H1006" strokeDasharray="30 22" />,
    trees: [...treeRow(50, 420, 660), [100, 60, 40], [90, 440, 40], [180, 490, 30], [450, 490, 34]],
    objects: (
      <>
        <LevelCrossing tracks={[740]} top={152} bottom={300} />
        <KeeperHouse x={830} y={352} />
        <StopHere x={630} top={230} bottom={300} dashed />
        <ClosedBarrier x={676} y={324} to={238} />
        <ClosedBarrier x={806} y={128} to={214} />
        <RailSignal x={630} y={430} yellow />
      </>
    ),
    vehicles: [
      {
        id: "red",
        ...RED_CAR,
        x: 160,
        y: 263,
        speed: 165,
        haltsAt: 572,
        go: 0,
        still: 5.4,
        mark: "go",
        label: { ka: "შუქნიშანთან", en: "At the light", ru: "У светофора" },
        caption: {
          ka: "ნახევარშლაგბაუმი დაკეტილია: ყვითელი ციმციმის დროსაც შუქნიშანთან გაჩერდი.",
          en: "The half barrier is closed: stop at the light, even if it flashes yellow.",
          ru: "Полушлагбаум закрыт: остановись у светофора, даже если мигает жёлтый.",
        },
      },
    ],
  }),
  "red",
  740,
);
