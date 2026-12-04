import { treeRow } from "../placesC";
import { roadway } from "../roadway";
import { RED_CAR, truck } from "../vehicles";

/** Ticket 279, copied from its photo: three lanes, the middle one is for both directions. Lorry and car are in the middle one. */
export default roadway({
  lane: 82,
  oncoming: 1,
  ours: 2,
  centreY: 230,
  centre: "dashed",
  country: true,
  scale: 0.72,
  trees: [...treeRow(62), ...treeRow(480)],
  vehicles: [
    {
      id: "lorry",
      ...truck({ cab: "#2f5f9e", bed: "#5a5f66", inside: "#4b5056" }),
      x: 430,
      y: 271,
      speed: 125,
      leaving: 125,
      shifts: [[470, 775, 353]],
      forbidden: [],
      blinker: "right",
      go: 0,
      mark: "stop",
      label: { ka: "სატვირთო", en: "Lorry", ru: "Грузовик" },
      caption: {
        ka: "შუა ზოლი გასწრების ან მოხვევისთვისაა: სატვირთო მარჯვნივ უნდა გადავიდეს.",
        en: "The middle lane is for overtaking or turning: the lorry has to move to the right.",
        ru: "Средняя полоса для обгона или поворота: грузовик должен перестроиться вправо.",
      },
    },
    {
      id: "red",
      ...RED_CAR,
      x: 170,
      y: 271,
      speed: 230,
      forbidden: [[200, 505, 189], [650, 955, 271]],
      go: 3.2,
      still: 4.2,
      mark: "stop",
      label: { ka: "წითელი", en: "Red", ru: "Красный" },
      caption: {
        ka: "საპირისპირო განაპირა ზოლზე გასვლა აკრძალულია: წითელი შუა ზოლში რჩება.",
        en: "The far oncoming lane is forbidden: the red car stays in the middle lane.",
        ru: "Выезжать на крайнюю встречную полосу запрещено: красный остаётся на средней.",
      },
    },
  ],
});
