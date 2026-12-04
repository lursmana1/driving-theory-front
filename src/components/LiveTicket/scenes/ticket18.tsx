import { crossroad } from "../crossroad";
import { Officer } from "../people";
import { BLUE_CAR, RED_CAR, WHITE_CAR } from "../vehicles";

/**
 * Ticket 18, copied from its photo: the officer faces us with his right arm forward. The white car comes from his left side, we from his
 * chest side, the blue car from behind him.
 */
export default crossroad({
  lanes: [54, 82],
  scale: 0.66,
  arms: {
    n: { in: 2, out: 2, centre: "solid", stop: "line", sign: "main" },
    e: { sign: "giveWay" },
    s: { in: 3, out: 3, centre: "solid", dividers: "solid", crosswalk: true, stop: "line", sign: "main" },
    w: {},
  },
  buildings: [
    [0, 0, 270, 84],
    [740, 0, 266, 84],
  ],
  trees: [
    [80, 120, 24],
    [200, 120, 24],
    [320, 40, 24],
    [690, 40, 24],
    [800, 120, 24],
    [920, 120, 24],
    [120, 440, 30],
    [880, 440, 30],
  ],
  surface: <Officer x={440} y={262} facing="s" />,
  vehicles: [
    {
      id: "white",
      ...WHITE_CAR,
      from: "e",
      to: "e",
      go: 0,
      mark: "go",
      label: { ka: "თეთრი, წითელი", en: "White, red", ru: "Белый, красный" },
      caption: {
        ka: "მარეგულირებლის მარცხნიდან ყველა მიმართულება ღიაა, მკერდიდან მხოლოდ მარჯვნივ.",
        en: "White, from the officer's left side, may go anywhere; red, from his chest side, only right.",
        ru: "Слева от регулировщика открыто всё, а со стороны его груди можно только направо.",
      },
    },
    {
      id: "red",
      ...RED_CAR,
      from: "s",
      to: "e",
      lane: 3,
      go: 3.6,
    },
    {
      id: "blue",
      ...BLUE_CAR,
      from: "n",
      to: "e",
      stays: true,
      go: 7,
      mark: "stop",
      label: { ka: "ლურჯი", en: "Blue", ru: "Синий" },
      caption: {
        ka: "ლურჯი მარეგულირებელს ზურგის მხრიდან უახლოვდება, ამიტომ უნდა გაჩერდეს.",
        en: "The blue car comes from behind the officer, so it has to stop.",
        ru: "Синий приближается к регулировщику со спины, поэтому должен остановиться.",
      },
    },
  ],
});
