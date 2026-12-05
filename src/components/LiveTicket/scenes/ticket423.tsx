import { KeeperHouse, LevelCrossing, RailSignal, SideRoad, StopHere, StopLine, StopSign, stopped } from "../crossings";
import { ClosedBarrier, treeRow } from "../placesC";
import { roadway } from "../roadway";
import { withTrain } from "../trains";
import { WHITE_CAR } from "../vehicles";

/** Ticket 423, copied from its photo: a train goes past, the barrier is closed, the lamp is red. The stop line and the STOP sign come first. */
export default withTrain(
  stopped(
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
      markings: <path d="M6 226H420M830 226H1006" strokeDasharray="30 22" />,
      trees: [...treeRow(50, 420, 660), ...treeRow(50, 830), [100, 60, 36], [90, 440, 42], [160, 500, 30], [970, 480, 34]],
      objects: (
        <>
          <LevelCrossing tracks={[740]} top={152} bottom={300} />
          <KeeperHouse x={830} y={352} />
          <StopHere x={490} top={226} bottom={300} />
          <StopLine x={490} centre={226} edge={300} />
          <ClosedBarrier x={662} y={324} to={238} />
          <RailSignal x={640} y={430} red="left" />
          <StopSign x={490} y={372} />
        </>
      ),
      vehicles: [
        {
          id: "white",
          ...WHITE_CAR,
          x: 130,
          y: 263,
          speed: 165,
          haltsAt: 430,
          go: 0,
          still: 3.6,
          mark: "go",
          label: { ka: "„სდექ“ ხაზთან", en: "At the stop line", ru: "У стоп-линии" },
          caption: {
            ka: "წითელი სიგნალის დროს „სდექ“ ხაზთან გაჩერდი და არა უშუალოდ შლაგბაუმთან.",
            en: "When the light is red, stop at the stop line, not right at the barrier.",
            ru: "На красный сигнал остановись у стоп-линии, а не вплотную к шлагбауму.",
          },
        },
      ],
    }),
    "white",
    740,
  ),
  { x: 740, up: true, front: -260, carriages: 4, speed: 260, lastFront: -260 },
);
