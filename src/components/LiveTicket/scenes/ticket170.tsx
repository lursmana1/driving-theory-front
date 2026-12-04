import { LightHead } from "../art";
import { crossroad } from "../crossroad";
import { LaneLights } from "../signals";
import { BLUE_CAR } from "../vehicles";

/**
 * Ticket 170, copied from its photo: two lights on one beam, each above its own lane; our car stands in the left lane, whose
 * light shows arrows straight on and to the left. The same car shows the directions.
 */
export default crossroad({
  lanes: [62, 58],
  scale: 0.68,
  centreY: 215,
  arms: {
    n: { centre: "solid", crosswalk: true },
    e: { in: 2, out: 2, centre: "solid", crosswalk: true },
    s: { in: 2, out: 2, centre: "solid", dividers: "solid", stop: "line" },
    w: { in: 2, out: 2, centre: "solid", light: "red" },
  },
  buildings: [
    [0, 0, 330, 60],
    [680, 0, 326, 60],
  ],
  trees: [
    [390, 50, 22],
    [90, 430, 30],
    [220, 480, 24],
  ],
  surface: (
    <LaneLights
      x={724}
      y={348}
      lanes={[{ light: <LightHead green="upLeft" />, art: BLUE_CAR.art }, { light: <LightHead green="upRight" /> }]}
    />
  ),
  vehicles: [
    {
      id: "straight",
      ...BLUE_CAR,
      copyOf: "straight",
      from: "s",
      to: "n",
      go: 1.8,
      mark: "go",
      label: { ka: "პირდაპირ", en: "Straight on", ru: "Прямо" },
      caption: {
        ka: "შენი ზოლის თავზე მარცხენა შუქნიშანია: ერთი ისარი პირდაპირ გიშვებს.",
        en: "The left light hangs above your lane: one arrow lets you go straight on.",
        ru: "Над твоей полосой левый светофор: одна стрелка пускает прямо.",
      },
    },
    {
      id: "left",
      ...BLUE_CAR,
      copyOf: "straight",
      from: "s",
      to: "w",
      go: 4.8,
      mark: "go",
      label: { ka: "მარცხნივ", en: "Left", ru: "Налево" },
      caption: {
        ka: "მეორე ისარი მარცხნივ მოხვევის ნებას გრთავს.",
        en: "The second arrow lets you turn left.",
        ru: "Вторая стрелка разрешает поворот налево.",
      },
    },
    {
      id: "back",
      ...BLUE_CAR,
      copyOf: "straight",
      from: "s",
      to: "s",
      go: 7.8,
      mark: "go",
      label: { ka: "მობრუნება", en: "U-turn", ru: "Разворот" },
      caption: {
        ka: "მარცხენა ისარი მობრუნების უფლებასაც გაძლევს.",
        en: "The left arrow also lets you make a U-turn.",
        ru: "Стрелка налево разрешает и разворот.",
      },
    },
    {
      id: "right",
      ...BLUE_CAR,
      copyOf: "straight",
      from: "s",
      to: "e",
      numberRight: true,
      stays: true,
      go: 13.2,
      mark: "stop",
      label: { ka: "მარჯვნივ", en: "Right", ru: "Направо" },
      caption: {
        ka: "მარჯვენა ისარი მხოლოდ მარჯვენა ზოლისთვის ანთია: შენ მარჯვნივ ვერ მოუხვევ.",
        en: "The arrow to the right is only for the right lane: you may not turn right.",
        ru: "Стрелка направо горит только для правой полосы: тебе направо нельзя.",
      },
    },
  ],
});
