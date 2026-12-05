import { OnlySign } from "../art";
import { crossroad } from "../crossroad";
import { LIGHT_BLUE_CAR } from "../vehicles";

/**
 * Ticket 1157, copied from its photo: we give way, and a temporary sign "left only" stands in the middle of the junction. We are in the left
 * lane. The same car shows both directions.
 */
export default crossroad({
  lanes: [62, 84],
  scale: 0.72,
  centreY: 230,
  arms: {
    n: { in: 2, out: 2, centre: "double", crosswalk: true },
    e: { centre: "solid", crosswalk: true },
    s: { in: 2, out: 2, centre: "solid", dividers: "solidIn", stop: "teeth", sign: "giveWay" },
    w: { centre: "solid", crosswalk: true },
  },
  buildings: [[760, 0, 246, 80]],
  trees: [
    [60, 60, 30],
    [180, 80, 28],
    [300, 60, 28],
    [690, 60, 26],
    [80, 450, 32],
    [230, 480, 28],
    [880, 440, 36],
  ],
  objects: (
    <g transform="translate(466 250) scale(0.95)">
      <OnlySign x={0} y={0} way="left" stand />
    </g>
  ),
  vehicles: [
    {
      id: "left",
      ...LIGHT_BLUE_CAR,
      copyOf: "left",
      from: "s",
      to: "w",
      numberRight: true,
      go: 1.8,
      mark: "go",
      label: { ka: "მარცხნივ", en: "Left", ru: "Налево" },
      caption: {
        ka: "დროებითი ნიშანი მხოლოდ ისრის მიმართულებით, ანუ მარცხნივ მოძრაობის ნებას გრთავს.",
        en: "The temporary sign only lets you go where the arrow points, that is, to the left.",
        ru: "Временный знак разрешает движение только по стрелке, то есть налево.",
      },
    },
    {
      id: "back",
      ...LIGHT_BLUE_CAR,
      copyOf: "left",
      from: "s",
      to: "s",
      toLane: 2,
      numberRight: true,
      go: 5.8,
      mark: "go",
      label: { ka: "მობრუნება", en: "U-turn", ru: "Разворот" },
      caption: {
        ka: "ნიშანი, რომელიც მარცხნივ მოხვევის ნებას რთავს, მობრუნების უფლებასაც იძლევა.",
        en: "A sign that allows a left turn also allows a U-turn.",
        ru: "Знак, который разрешает поворот налево, разрешает и разворот.",
      },
    },
  ],
});
