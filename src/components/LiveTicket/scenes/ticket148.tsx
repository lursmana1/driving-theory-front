import { crossroad } from "../crossroad";
import { RED_CAR } from "../vehicles";

/**
 * Ticket 148, copied from its photo: the lit green lamp has arrows straight on and to the right, the extra section on the
 * left is dark. The same car shows the directions.
 */
export default crossroad({
  lanes: [84, 80],
  scale: 0.78,
  centreY: 250,
  arms: {
    n: { centre: "solid", crosswalk: true, stop: "line" },
    e: { crosswalk: true },
    s: { centre: "solid", crosswalk: true, stop: "line", light: "arrowsUpRight", bigLight: true },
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
      ...RED_CAR,
      copyOf: "straight",
      from: "s",
      to: "n",
      go: 1.8,
      mark: "go",
      label: { ka: "პირდაპირ", en: "Straight on", ru: "Прямо" },
      caption: {
        ka: "მწვანეში ორი ისარია, პირდაპირ და მარჯვნივ: პირდაპირ წასვლა შეგიძლია.",
        en: "The green lamp has two arrows, straight on and right: you may go straight on.",
        ru: "В зелёном две стрелки, прямо и направо: прямо ехать можно.",
      },
    },
    {
      id: "right",
      ...RED_CAR,
      copyOf: "straight",
      from: "s",
      to: "e",
      go: 4.8,
      mark: "go",
      label: { ka: "მარჯვნივ", en: "Right", ru: "Направо" },
      caption: {
        ka: "მეორე ისარი მარჯვნივ მოხვევის ნებას გრთავს.",
        en: "The second arrow lets you turn right.",
        ru: "Вторая стрелка разрешает поворот направо.",
      },
    },
    {
      id: "left",
      ...RED_CAR,
      copyOf: "straight",
      from: "s",
      to: "w",
      numberRight: true,
      stays: true,
      go: 7.8,
      mark: "stop",
      label: { ka: "მარცხნივ", en: "Left", ru: "Налево" },
      caption: {
        ka: "მარცხენა დამატებითი სექცია ჩამქრალია: მარცხნივ მოხვევა აკრძალულია.",
        en: "The extra section on the left is dark: turning left is forbidden.",
        ru: "Дополнительная секция слева не горит: поворот налево запрещён.",
      },
    },
  ],
});
