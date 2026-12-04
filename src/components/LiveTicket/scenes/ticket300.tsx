import { PassLeftSign, Roller, treeRow } from "../placesC";
import { NoOvertakingSign, Person } from "../roadside";
import { roadway } from "../roadway";
import { BLACK_CAR, truck } from "../vehicles";

/** Ticket 300, copied from its photo: road works close our lane, and the sign on the road points past them on the left. */
export default roadway({
  lane: 80,
  oncoming: 2,
  ours: 1,
  centreY: 270,
  centre: "solid",
  country: true,
  scale: 0.7,
  trees: [...treeRow(50), ...treeRow(480, 330)],
  objects: (
    <>
      <rect x={600} y={276} width={330} height={66} fill="#20262d" />
      <PassLeftSign x={555} y={310} />
      <Roller x={680} y={310} />
      <Person x={830} y={294} shirt="#e2b34a" />
      <Person x={885} y={322} shirt="#e2b34a" />
      <NoOvertakingSign x={230} y={450} />
    </>
  ),
  vehicles: [
    {
      id: "black",
      ...BLACK_CAR,
      x: 150,
      y: 310,
      shifts: [[190, 485, 230]],
      blinker: "left",
      go: 1.8,
      still: 4.2,
      mark: "go",
      label: { ka: "შავი", en: "Black", ru: "Чёрный" },
      caption: {
        ka: "შავი ნიშნის მიხედვით მარცხნიდან უვლის: უწყვეტი ხაზის გადაკვეთა აქ ნებადართულია.",
        en: "It passes on the left, as the sign says: here it may cross the solid line.",
        ru: "Чёрный объезжает слева, как велит знак: сплошную линию здесь пересекать можно.",
      },
    },
    {
      id: "lorry",
      ...truck({ cab: "#f2f4f6", bed: "#cfd6dd", inside: "#dfe4e9", box: true }),
      x: 800,
      y: 150,
      oncoming: true,
      traffic: true,
      go: 0,
    },
  ],
});
