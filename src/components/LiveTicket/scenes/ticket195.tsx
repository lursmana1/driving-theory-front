import { crossroad } from "../crossroad";
import { Officer } from "../people";
import { GREEN_CAR } from "../vehicles";

/**
 * Ticket 195, copied from its photo: the officer faces left with his right arm forward, and we come from his left side. The same car shows
 * the four directions one after another.
 */
export default crossroad({
  lanes: [84, 78],
  scale: 0.76,
  arms: {
    n: { crosswalk: true },
    e: { crosswalk: true },
    s: { centre: "solid", crosswalk: true },
    w: { crosswalk: true },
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
  surface: <Officer x={460} y={178} facing="w" />,
  vehicles: [
    {
      id: "right",
      ...GREEN_CAR,
      copyOf: "right",
      from: "s",
      to: "e",
      go: 1.8,
      mark: "go",
      label: { ka: "მარჯვნივ", en: "Right", ru: "Направо" },
      caption: {
        ka: "მარეგულირებლის მარცხენა გვერდიდან ყველა მიმართულება ღიაა, მარჯვნივაც.",
        en: "From the officer's left side every direction is open, the right one too.",
        ru: "Со стороны левого бока регулировщика открыты все направления, в том числе направо.",
      },
    },
    {
      id: "straight",
      ...GREEN_CAR,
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
      ...GREEN_CAR,
      copyOf: "right",
      from: "s",
      to: "w",
      go: 7.2,
      mark: "go",
      label: { ka: "მარცხნივ", en: "Left", ru: "Налево" },
      caption: {
        ka: "მარცხნივ მოხვევაც ნებადართულია.",
        en: "Turning left is allowed too.",
        ru: "Поворот налево тоже разрешён.",
      },
    },
    {
      id: "back",
      ...GREEN_CAR,
      copyOf: "right",
      from: "s",
      to: "s",
      go: 9.9,
      mark: "go",
      label: { ka: "მობრუნება", en: "U-turn", ru: "Разворот" },
      caption: {
        ka: "ამ სიგნალზე მობრუნებაც შეგიძლია.",
        en: "You may also make a U-turn at this signal.",
        ru: "На этот сигнал можно и развернуться.",
      },
    },
  ],
});
