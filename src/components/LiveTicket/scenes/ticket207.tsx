import { crossroad, Sign } from "../crossroad";
import { Officer } from "../people";
import { GREY_CAR } from "../vehicles";

/**
 * Ticket 207, copied from its photo: the officer stands sideways to us with his arms down. The same car shows the directions.
 */
export default crossroad({
  lanes: [84, 80],
  scale: 0.78,
  arms: {
    n: { centre: "solid", crosswalk: true, stop: "line" },
    e: { crosswalk: true },
    s: { centre: "dashed", crosswalk: true },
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
  surface: (
    <>
      <Sign type="giveWay" x={662} y={430} />
      <Officer x={462} y={246} facing="e" arms="down" />
    </>
  ),
  vehicles: [
    {
      id: "right",
      ...GREY_CAR,
      copyOf: "right",
      from: "s",
      to: "e",
      go: 1.8,
      mark: "go",
      label: { ka: "მარჯვნივ", en: "Right", ru: "Направо" },
      caption: {
        ka: "მარეგულირებელი გვერდით დგას: შეგიძლია მარჯვნივ მოუხვიო.",
        en: "The officer stands sideways to you: you may turn right.",
        ru: "Регулировщик стоит к тебе боком: можно повернуть направо.",
      },
    },
    {
      id: "straight",
      ...GREY_CAR,
      copyOf: "right",
      from: "s",
      to: "n",
      go: 4.5,
      mark: "go",
      label: { ka: "პირდაპირ", en: "Straight on", ru: "Прямо" },
      caption: {
        ka: "პირდაპირაც შეგიძლია წახვიდე.",
        en: "You may go straight on too.",
        ru: "Прямо тоже можно.",
      },
    },
    {
      id: "left",
      ...GREY_CAR,
      copyOf: "right",
      from: "s",
      to: "w",
      numberRight: true,
      stays: true,
      go: 7.5,
      mark: "stop",
      label: { ka: "მარცხნივ", en: "Left", ru: "Налево" },
      caption: {
        ka: "გვერდის მხრიდან მარცხნივ მოხვევას ეს სიგნალი კრძალავს.",
        en: "From his side, this signal forbids turning left.",
        ru: "Со стороны бока этот сигнал запрещает поворот налево.",
      },
    },
  ],
});
