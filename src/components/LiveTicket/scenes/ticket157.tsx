import { LightHead } from "../art";
import { crossroad } from "../crossroad";
import { LaneLights } from "../signals";
import { RED_CAR, truck, VAN } from "../vehicles";

/**
 * Ticket 157, copied from its photo: three lights on one beam: green arrow left, red arrow straight on, green arrow right. The
 * red car stands in the left one of three lanes, a minibus and a tipper truck in the others. The same car shows the directions.
 */
export default crossroad({
  lanes: [54, 60],
  scale: 0.6,
  centreY: 215,
  arms: {
    n: { in: 3, out: 3, centre: "double", crosswalk: true },
    e: { centre: "solid", crosswalk: true },
    s: { in: 3, out: 3, centre: "double", dividers: "solid", stop: "line" },
    w: {},
  },
  trees: [
    [60, 110, 30],
    [180, 90, 34],
    [300, 60, 28],
    [710, 50, 28],
    [840, 80, 34],
    [960, 60, 28],
    [90, 400, 34],
    [220, 470, 30],
  ],
  surface: (
    <LaneLights
      x={688}
      y={344}
      cell={98}
      lanes={[
        { light: <LightHead green="left" />, art: RED_CAR.art },
        { light: <LightHead red="up" />, art: VAN.art, artScale: 0.36 },
        { light: <LightHead green="right" />, art: truck({ cab: "#e9b820" }).art, artScale: 0.26 },
      ]}
    />
  ),
  standing: [
    { art: VAN.art, arm: "s", lane: 2, at: 116 },
    { art: truck({ cab: "#e9b820" }).art, arm: "s", lane: 3, at: 136 },
  ],
  vehicles: [
    {
      id: "left",
      ...RED_CAR,
      copyOf: "left",
      from: "s",
      to: "w",
      go: 1.8,
      mark: "go",
      label: { ka: "მარცხნივ", en: "Left", ru: "Налево" },
      caption: {
        ka: "შენს ზოლს მარცხნივ მიმართული მწვანე ისარი უნთია: შეგიძლია მოუხვიო.",
        en: "Your lane has a green arrow to the left: you may turn left.",
        ru: "Для твоей полосы горит зелёная стрелка налево: можно повернуть.",
      },
    },
    {
      id: "back",
      ...RED_CAR,
      copyOf: "left",
      from: "s",
      to: "s",
      toLane: 2,
      go: 5,
      mark: "go",
      label: { ka: "მობრუნება", en: "U-turn", ru: "Разворот" },
      caption: {
        ka: "მარცხენა ისარი მობრუნების უფლებასაც გაძლევს.",
        en: "The left arrow also lets you make a U-turn.",
        ru: "Стрелка налево разрешает и разворот.",
      },
    },
    {
      id: "straight",
      ...RED_CAR,
      copyOf: "left",
      from: "s",
      to: "n",
      stays: true,
      go: 10.4,
      mark: "stop",
      label: { ka: "პირდაპირ, მარჯვნივ", en: "Straight on, right", ru: "Прямо, направо" },
      caption: {
        ka: "პირდაპირ წითელი ისარი კრძალავს, მარჯვნივ კი მარჯვენა ზოლიდან უხვევენ.",
        en: "Straight on the red arrow forbids it, and a right turn is made from the right lane.",
        ru: "Прямо запрещает красная стрелка, а направо поворачивают из правой полосы.",
      },
    },
    {
      id: "right",
      ...RED_CAR,
      copyOf: "left",
      from: "s",
      to: "e",
      stays: true,
      go: 10.4,
    },
  ],
});
