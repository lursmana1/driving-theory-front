import { crossroad } from "../crossroad";
import { BLUE_CAR, WHITE_CAR } from "../vehicles";

/**
 * Ticket 110, copied from its photo: green with the lit section to the left; the blue car turns left from the left lane, the
 * white one goes straight on from the right lane. The same place as ticket 108.
 */
export default crossroad({
  lanes: [62, 58],
  scale: 0.68,
  centreY: 225,
  arms: {
    n: { centre: "solid", crosswalk: true },
    e: { in: 2, out: 2, centre: "solid", crosswalk: true },
    s: { in: 2, out: 2, centre: "solid", dividers: "solid", stop: "line", light: "greenLeft", bigLight: true },
    w: { in: 2, out: 2, centre: "solid", light: "red" },
  },
  buildings: [
    [0, 0, 330, 70],
    [680, 0, 326, 70],
  ],
  trees: [
    [390, 60, 22],
    [90, 440, 30],
    [220, 480, 24],
  ],
  vehicles: [
    {
      id: "blue",
      ...BLUE_CAR,
      from: "s",
      to: "w",
      go: 1.8,
      mark: "go",
      label: { ka: "ლურჯი", en: "Blue", ru: "Синий" },
      caption: {
        ka: "ძირითადი მწვანეც უნთია და მარცხენა ისარიც: ლურჯს მარცხნივ მოხვევა შეუძლია.",
        en: "Both the main green and the arrow to the left are lit: the blue car may turn left.",
        ru: "Горят и основной зелёный, и стрелка налево: синий может повернуть налево.",
      },
    },
    {
      id: "white",
      ...WHITE_CAR,
      from: "s",
      to: "n",
      lane: 2,
      shifts: [[-125, 85, -62]],
      numberRight: true,
      go: 5.2,
      mark: "go",
      label: { ka: "თეთრი", en: "White", ru: "Белый" },
      caption: {
        ka: "თეთრი მარჯვენა ზოლიდან პირდაპირ მიდის: მათი გზები არ იკვეთება.",
        en: "The white car goes straight on from the right lane: their ways don't cross.",
        ru: "Белый едет прямо из правой полосы: их пути не пересекаются.",
      },
    },
  ],
});
