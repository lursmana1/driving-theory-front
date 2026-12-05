import { ART } from "../art";
import { crossroad } from "../crossroad";
import { Officer } from "../people";
import { BUS, WHITE_CAR, truck } from "../vehicles";

/**
 * Ticket 210, copied from its photo: the officer faces right with his right arm forward. The white car comes from his left side down the far
 * road (a grass strip between its halves) and turns back; the bus comes from behind him, the lorry from his chest side.
 */
export default crossroad({
  lanes: [84, 78],
  scale: 0.66,
  arms: {
    n: { centre: "solid", crosswalk: true },
    e: { centre: "solid", crosswalk: true },
    s: { centre: "solid", crosswalk: true },
    w: { centre: "solid", crosswalk: true },
  },
  grass: [
    [0, 0, 380, 150],
    [626, 0, 380, 150],
    [0, 400, 380, 142],
    [626, 400, 380, 142],
  ],
  trees: [
    [90, 70, 30],
    [250, 60, 28],
    [760, 70, 30],
    [920, 60, 28],
  ],
  surface: (
    <>
      <rect x={491} y={-10} width={24} height={128} rx={10} fill={ART.grass} stroke={ART.kerb} strokeWidth={3} />
      <Officer x={503} y={262} facing="e" />
    </>
  ),
  vehicles: [
    {
      id: "car",
      ...WHITE_CAR,
      from: "n",
      to: "n",
      go: 0.6,
      mark: "go",
      label: { ka: "მსუბუქი", en: "Car", ru: "Легковой" },
      caption: {
        ka: "მსუბუქი მარეგულირებლის მარცხენა გვერდიდან მოდის: ყველა მიმართულება ღიაა.",
        en: "The car comes from the officer's left side: it may go in any direction.",
        ru: "Легковой едет со стороны левого бока регулировщика: ему можно в любом направлении.",
      },
    },
    {
      id: "bus",
      ...BUS,
      from: "w",
      to: "e",
      stays: true,
      go: 4.6,
      mark: "stop",
      label: { ka: "ავტობუსი, სატვირთო", en: "Bus, lorry", ru: "Автобус, грузовик" },
      caption: {
        ka: "ზურგის მხრიდან უნდა გაჩერდე, მკერდის მხრიდან კი მხოლოდ მარჯვნივ შეიძლება.",
        en: "From behind the officer you have to stop, from his chest side you may only turn right.",
        ru: "Со стороны спины нужно остановиться, со стороны груди можно только направо.",
      },
    },
    {
      id: "truck",
      ...truck({ cab: "#f2a51d" }),
      from: "e",
      to: "w",
      stays: true,
      go: 4.6,
    },
  ],
});
