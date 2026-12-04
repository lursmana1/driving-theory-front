import { crossroad } from "../crossroad";
import { BLUE_CAR } from "../vehicles";

/**
 * Ticket 149, copied from its photo: the lit green lamp has arrows straight on and to the left, the extra section on the
 * right is dark. The same car shows the directions.
 */
export default crossroad({
  lanes: [84, 80],
  scale: 0.78,
  centreY: 250,
  arms: {
    n: { centre: "solid", crosswalk: true, stop: "line" },
    e: { crosswalk: true },
    s: { centre: "solid", crosswalk: true, stop: "line", light: "arrowsUpLeft", bigLight: true },
    w: { crosswalk: true },
  },
  grass: [[700, 0, 306, 100]],
  trees: [
    [80, 100, 26],
    [210, 60, 28],
    [330, 110, 24],
    [690, 40, 24],
    [90, 440, 34],
    [230, 490, 26],
    [940, 470, 30],
  ],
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
        ka: "მწვანეში ორი ისარია, პირდაპირ და მარცხნივ: პირდაპირ წასვლა შეგიძლია.",
        en: "The green lamp has two arrows, straight on and left: you may go straight on.",
        ru: "В зелёном две стрелки, прямо и налево: прямо ехать можно.",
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
        ka: "მარცხენა ისარი მობრუნების უფლებასაც გაძლევს: აქ მას არაფერი კრძალავს.",
        en: "The left arrow also lets you make a U-turn: nothing forbids it here.",
        ru: "Стрелка налево разрешает и разворот: здесь его ничто не запрещает.",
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
        ka: "მარჯვენა დამატებითი სექცია ჩამქრალია: მარჯვნივ მოხვევა აკრძალულია.",
        en: "The extra section on the right is dark: turning right is forbidden.",
        ru: "Дополнительная секция справа не горит: поворот направо запрещён.",
      },
    },
  ],
});
