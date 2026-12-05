import { KeeperHouse, LevelCrossing, OpenBarrier, RailSignal, RailwaySign, StopHere, StopLine, StopSign, stopped } from "../crossings";
import { Keeper, KeeperCloseUp } from "../people";
import { treeRow } from "../placesC";
import { roadway } from "../roadway";
import { BLACK_CAR } from "../vehicles";

/** Ticket 427, copied from its photo: the barrier is open and the lamps are dark, but the keeper holds a red flag above his head. */
export default stopped(
  roadway({
    lane: 74,
    oncoming: 1,
    ours: 1,
    centreY: 226,
    country: true,
    scale: 0.66,
    markings: (
      <>
        <path d="M6 226H420M940 226H1006" strokeDasharray="30 22" />
        <path d="M0 158H700M850 158H1006M0 294H700M850 294H1006" />
        <path d="M930 226H870V158" fill="none" strokeWidth={8} />
      </>
    ),
    trees: [...treeRow(46, 200, 420), [60, 40, 36], [60, 500, 38], [260, 500, 30], [900, 470, 34]],
    objects: (
      <>
        <LevelCrossing tracks={[740, 814]} top={152} bottom={300} />
        <KeeperHouse x={896} y={4} />
        <StopHere x={490} top={226} bottom={300} />
        <StopLine x={490} centre={226} edge={300} />
        <OpenBarrier x={682} y={326} />
        <OpenBarrier x={870} y={126} up />
        <RailSignal x={636} y={444} tracks={2} />
        <StopSign x={490} y={372} />
        <RailwaySign x={150} y={424} stripes={1} barrier />
        <RailwaySign x={150} y={84} stripes={1} barrier />
        <Keeper x={660} y={226} arms="up" />
        <KeeperCloseUp x={560} y={74} />
      </>
    ),
    vehicles: [
      {
        id: "black",
        ...BLACK_CAR,
        x: 130,
        y: 263,
        speed: 165,
        haltsAt: 430,
        go: 0,
        still: 2.9,
        mark: "go",
        label: { ka: "„სდექ“ ხაზთან", en: "At the stop line", ru: "У стоп-линии" },
        caption: {
          ka: "თავზე მაღლა აწეული წითელი ალამი მოძრაობას კრძალავს: გაჩერდი „სდექ“ ხაზთან.",
          en: "A red flag held above the head forbids driving on: stop at the stop line.",
          ru: "Красный флаг над головой запрещает движение: остановись у стоп-линии.",
        },
      },
    ],
  }),
  "black",
  780,
);
