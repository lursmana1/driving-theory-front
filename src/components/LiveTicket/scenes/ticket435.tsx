import { KeeperHouse, LevelCrossing, RailCross } from "../crossings";
import { ClosedBarrier, redUntil, treeRow } from "../placesC";
import { StopBox } from "../roadside";
import { roadway } from "../roadway";
import { BLACK_CAR, WHITE_CAR } from "../vehicles";

/** Ticket 435, copied from its photo: a closed barrier, a black car waits. The white one wants to stand beside it, over the solid line. */
export default redUntil(
  roadway({
    lane: 68,
    oncoming: 2,
    ours: 2,
    centreY: 246,
    centre: "double",
    country: true,
    scale: 0.66,
    trees: [...treeRow(46, 0, 480), ...treeRow(50, 900), ...treeRow(470, 0, 560), ...treeRow(470, 900)],
    markings: (
      <>
        <path d="M6 178H660" strokeDasharray="30 22" />
        <path d="M0 314H676M0 116H1006M0 376H1006" />
        <path d="M676 252V376" strokeWidth={8} />
      </>
    ),
    objects: (
      <>
        <StopBox x={610} y={282} width={100} height={48} />
        <LevelCrossing tracks={[770, 844]} top={110} bottom={382} />
        <KeeperHouse x={570} y={4} />
        <ClosedBarrier x={704} y={400} to={252} />
        <ClosedBarrier x={912} y={92} to={240} />
        <RailCross x={640} y={455} />
      </>
    ),
    vehicles: [
      {
        id: "white",
        ...WHITE_CAR,
        x: 250,
        y: 348,
        cruise: 80,
        haltsAt: 490,
        forbidden: [[280, 545, 280]],
        go: 0,
        still: 0.4,
        mark: "stop",
        label: { ka: "თეთრი", en: "White", ru: "Белый" },
        caption: {
          ka: "უწყვეტი ხაზის გადაკვეთა აკრძალულია, ამიტომ თეთრი შავის უკან ჩერდება.",
          en: "Crossing the solid line is forbidden, so the white car stops behind the black one.",
          ru: "Пересекать сплошную линию запрещено, поэтому белый останавливается за чёрным.",
        },
      },
      { id: "black", ...BLACK_CAR, x: 610, y: 348, parked: true, stays: true, traffic: true, go: 0 },
    ],
  }),
  "white",
  600,
);
