import { ART } from "../art";
import { KeeperHouse, LevelCrossing, RailSignal, StopHere, StopLine, stopped } from "../crossings";
import { treeRow } from "../placesC";
import { roadway } from "../roadway";
import { GREY_CAR } from "../vehicles";

/** Ticket 414, copied from its photo: a level crossing without a barrier, the lamp is red. The stop line comes before the light. */
export default stopped(
  roadway({
    lane: 74,
    oncoming: 1,
    ours: 1,
    centreY: 246,
    country: true,
    scale: 0.66,
    markings: (
      <>
        <path d="M6 246H440M890 246H1006" strokeDasharray="30 22" />
        <path d="M890 246H830V172" fill="none" stroke={ART.marking} strokeWidth={8} />
      </>
    ),
    trees: [...treeRow(60, 0, 250), ...treeRow(500, 780), [970, 80, 38]],
    objects: (
      <>
        <LevelCrossing tracks={[740]} top={172} bottom={320} />
        <KeeperHouse x={810} y={30} />
        <StopHere x={510} top={246} bottom={320} />
        <StopLine x={510} centre={246} edge={320} />
        <RailSignal x={646} y={432} red="right" />
      </>
    ),
    vehicles: [
      {
        id: "grey",
        ...GREY_CAR,
        x: 150,
        y: 283,
        speed: 165,
        haltsAt: 450,
        go: 0,
        still: 4.4,
        mark: "go",
        label: { ka: "„სდექ“ ხაზთან", en: "At the stop line", ru: "У стоп-линии" },
        caption: {
          ka: "წითელი სიგნალი „სდექ“ ხაზის გადაკვეთას კრძალავს, ამიტომ ხაზთან გაჩერდი.",
          en: "The red light forbids crossing the stop line, so stop at the line.",
          ru: "Красный сигнал запрещает пересекать стоп-линию, поэтому остановись у неё.",
        },
      },
    ],
  }),
  "grey",
  740,
);
