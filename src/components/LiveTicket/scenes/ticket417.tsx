import { KeeperHouse, LevelCrossing, RailSignal, StopHere, StopSign, stopped } from "../crossings";
import { roadway } from "../roadway";
import { withTrain } from "../trains";
import { WHITE_CAR, YELLOW_CAR } from "../vehicles";

/** Ticket 417, copied from its photo: the lamp is red, a train comes. The yellow car has driven past its STOP sign, the white one stops at its own. */
export default withTrain(
  stopped(
    roadway({
      lane: 74,
      oncoming: 1,
      ours: 1,
      centreY: 246,
      country: true,
      scale: 0.66,
      markings: <path d="M6 246H520M720 246H1006" strokeDasharray="30 22" />,
      trees: [[70, 70, 36], [210, 50, 30], [70, 460, 40], [220, 490, 34], [780, 480, 34], [930, 460, 38]],
      objects: (
        <>
          <LevelCrossing tracks={[620]} top={172} bottom={320} />
          <KeeperHouse x={350} y={456} />
          <StopHere x={360} top={250} bottom={320} dashed />
          <StopHere x={810} top={172} bottom={242} dashed />
          <StopSign x={360} y={388} />
          <StopSign x={810} y={68} />
          <RailSignal x={516} y={438} red="right" />
          <RailSignal x={712} y={82} red="right" />
        </>
      ),
      vehicles: [
        {
          id: "yellow",
          ...YELLOW_CAR,
          x: 428,
          y: 283,
          parked: true,
          stays: true,
          go: 0,
          mark: "stop",
          label: { ka: "ყვითელი", en: "Yellow", ru: "Жёлтый" },
          caption: {
            ka: "ყვითელი „STOP“ ნიშანს გასცდა, წითელ სიგნალზე კი სწორედ იქ უნდა გაჩერებულიყო.",
            en: "The yellow car has passed the STOP sign, where it had to stop for the red light.",
            ru: "Жёлтый проехал знак «STOP», а на красный сигнал нужно было остановиться у него.",
          },
        },
        {
          id: "white",
          ...WHITE_CAR,
          x: 1250,
          y: 209,
          oncoming: true,
          cruise: 80,
          speed: 80,
          haltsAt: 868,
          go: 3.4,
          still: 6.3,
          mark: "go",
          label: { ka: "თეთრი", en: "White", ru: "Белый" },
          caption: {
            ka: "თეთრი „STOP“ ნიშანთან ჩერდება და წესს არ არღვევს.",
            en: "The white car stops at the STOP sign and breaks no rule.",
            ru: "Белый останавливается у знака «STOP» и правил не нарушает.",
          },
        },
      ],
    }),
    "white",
    620,
  ),
  { x: 620, up: true, front: 480, carriages: 3, speed: 250, lastFront: 180 },
);
