import { crossroad } from "../crossroad";
import { GREY_CAR } from "../vehicles";

/**
 * Ticket 388, copied from its photo: we have green and turn left from the left lane into a road with two lanes in our direction.
 * The same car shows both ways. The same place as ticket 110.
 */
export default crossroad({
  lanes: [62, 58],
  scale: 0.68,
  centreY: 225,
  arms: {
    n: { centre: "solid", crosswalk: true },
    e: { in: 2, out: 2, centre: "solid", crosswalk: true },
    s: { in: 2, out: 2, centre: "solid", stop: "line", light: "green", sign: "giveWay" },
    w: { in: 2, out: 2, centre: "solid", light: "red" },
  },
  buildings: [
    [0, 0, 330, 60],
    [680, 0, 326, 70],
  ],
  trees: [
    [390, 60, 22],
    [90, 440, 30],
    [220, 480, 24],
    [840, 440, 30],
  ],
  vehicles: [
    {
      id: "a",
      ...GREY_CAR,
      copyOf: "a",
      from: "s",
      to: "w",
      go: 1.8,
      mark: "go",
      label: { ka: "მარცხენა ზოლი (A)", en: "Left lane (A)", ru: "Левая полоса (A)" },
      caption: {
        ka: "A: ეს ზოლი შენი მიმართულებისაა, ამიტომ მოხვევისას მისი დაკავება შეგიძლია.",
        en: "A: this lane goes in your direction, so you may turn into it.",
        ru: "A: эта полоса твоего направления, поэтому повернуть на неё можно.",
      },
    },
    {
      id: "b",
      ...GREY_CAR,
      copyOf: "a",
      from: "s",
      to: "w",
      toLane: 2,
      numberRight: true,
      go: 5.8,
      mark: "go",
      label: { ka: "მარჯვენა ზოლი (B)", en: "Right lane (B)", ru: "Правая полоса (B)" },
      caption: {
        ka: "B: ესეც შენი მხარეა. მთავარია, საპირისპირო მოძრაობის მხარეს არ გახვიდე.",
        en: "B: this is your side too. Just don't end up on the side of oncoming traffic.",
        ru: "B: это тоже твоя сторона. Главное — не оказаться на встречной.",
      },
    },
  ],
});
