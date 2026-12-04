import { crossroad } from "../crossroad";
import { Officer } from "../people";
import { GREY_CAR } from "../vehicles";

/**
 * Ticket 206, copied from its photo: the officer stands sideways to us with his arms down. We stand in the left lane. The same car shows the
 * directions.
 */
export default crossroad({
  lanes: [64, 78],
  scale: 0.74,
  arms: {
    n: { in: 2, out: 2, centre: "solid", stop: "line", sign: "main" },
    e: { centre: "solid" },
    s: { in: 2, out: 2, centre: "solid", dividers: "solid", stop: "line", sign: "main" },
    w: { centre: "solid" },
  },
  grass: [
    [0, 0, 330, 150],
    [680, 0, 326, 150],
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
  surface: <Officer x={455} y={240} facing="e" arms="down" />,
  vehicles: [
    {
      id: "straight",
      ...GREY_CAR,
      copyOf: "straight",
      from: "s",
      to: "n",
      go: 1.8,
      mark: "go",
      label: { ka: "პირდაპირ", en: "Straight on", ru: "Прямо" },
      caption: {
        ka: "მარეგულირებელი გვერდით დგას, შენ კი მარცხენა ზოლში ხარ: მხოლოდ პირდაპირ შეგიძლია.",
        en: "From the officer's side you may go straight on or right, from the left lane only straight on.",
        ru: "Со стороны бока регулировщика можно прямо и направо, а из левой полосы только прямо.",
      },
    },
    {
      id: "left",
      ...GREY_CAR,
      copyOf: "straight",
      from: "s",
      to: "w",
      numberRight: true,
      stays: true,
      go: 4.8,
      mark: "stop",
      label: { ka: "მარცხნივ, მარჯვნივ", en: "Left, right", ru: "Налево, направо" },
      caption: {
        ka: "მარცხნივ მოხვევას სიგნალი გიკრძალავს, მარჯვნივ კი მარჯვენა ზოლიდან უხვევენ.",
        en: "The signal forbids the left turn, and a right turn is made from the right lane.",
        ru: "Поворот налево запрещает сигнал, а направо поворачивают из правой полосы.",
      },
    },
    {
      id: "right",
      ...GREY_CAR,
      copyOf: "straight",
      from: "s",
      to: "e",
      numberRight: true,
      stays: true,
      go: 4.8,
    },
  ],
});
