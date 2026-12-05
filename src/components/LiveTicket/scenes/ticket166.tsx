import { crossroad } from "../crossroad";
import { BROWN_CAR } from "../placesF";

/**
 * Ticket 166, copied from its photo: a main road with a side road on the left, the red light is on and we stand in the left of two lanes.
 * The same car shows the directions; it goes nowhere.
 */
export default crossroad({
  lanes: [66, 84],
  scale: 0.76,
  centreY: 220,
  arms: {
    n: { in: 2, out: 2, centre: "dashed" },
    s: {
      in: 2,
      out: 2,
      centre: "solid",
      dividers: "solidIn",
      crosswalk: true,
      stop: "line",
      light: "red",
      sign: "main",
      bigLight: true,
    },
    w: { centre: "solid", crosswalk: true },
  },
  buildings: [[0, 0, 250, 76]],
  trees: [
    [320, 70, 26],
    [690, 70, 30],
    [690, 190, 30],
    [90, 440, 34],
    [240, 480, 28],
  ],
  vehicles: [
    {
      id: "straight",
      ...BROWN_CAR,
      copyOf: "straight",
      from: "s",
      to: "n",
      stays: true,
      go: 1.8,
      mark: "stop",
      label: { ka: "პირდაპირ (C)", en: "Straight on (C)", ru: "Прямо (C)" },
      caption: {
        ka: "C: წითელი სიგნალი მოძრაობას კრძალავს, ამიტომ „სდექ“ ხაზთან გაჩერდი.",
        en: "C: the red light forbids you to go, so stop at the stop line.",
        ru: "C: красный сигнал запрещает движение, поэтому остановись у стоп-линии.",
      },
    },
    {
      id: "left",
      ...BROWN_CAR,
      copyOf: "straight",
      from: "s",
      to: "w",
      stays: true,
      go: 5.8,
      mark: "stop",
      label: { ka: "მარცხნივ, უკან (B, A)", en: "Left, back (B, A)", ru: "Налево, назад (B, A)" },
      caption: {
        ka: "წითელზე ვერც მარცხნივ მოუხვევ (B) და ვერც მობრუნდები (A).",
        en: "On red you may not turn left (B) or make a U-turn (A) either.",
        ru: "На красный нельзя ни повернуть налево (B), ни развернуться (A).",
      },
    },
    { id: "back", ...BROWN_CAR, copyOf: "straight", from: "s", to: "s", stays: true, go: 5.8 },
  ],
});
