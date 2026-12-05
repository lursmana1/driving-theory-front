import { KeeperHouse, LevelCrossing, RailCross, StopHere, stopped } from "../crossings";
import { ClosedBarrier, treeRow } from "../placesC";
import { Distance } from "../roadside";
import { roadway } from "../roadway";
import { WHITE_CAR } from "../vehicles";

/** Ticket 415, copied from its photo: a closed half barrier, no light, no stop line and no STOP sign. So 5 m before the barrier count. */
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
        <KeeperHouse x={470} y={420} />
        <RailCross x={672} y={412} />
        <StopHere x={566} top={230} bottom={300} dashed />
        <ClosedBarrier x={672} y={324} to={238} />
        <ClosedBarrier x={882} y={128} to={214} />
        <Distance from={566} to={666} y={342} text="≥ 5 m" />
      </>
    ),
    vehicles: [
      {
        id: "white",
        ...WHITE_CAR,
        x: 160,
        y: 263,
        speed: 165,
        haltsAt: 508,
        go: 0,
        still: 4.8,
        mark: "go",
        label: { ka: "შლაგბაუმამდე 5 მ", en: "5 m before the barrier", ru: "5 м до шлагбаума" },
        caption: {
          ka: "არც „სდექ“ ხაზია, არც შუქნიშანი: ნახევარშლაგბაუმამდე სულ მცირე 5 მეტრი დატოვე.",
          en: "No stop line and no light here: stop at least 5 m before the half barrier.",
          ru: "Нет ни стоп-линии, ни светофора: остановись не ближе 5 м до полушлагбаума.",
        },
      },
    ],
  }),
  "white",
  780,
);
