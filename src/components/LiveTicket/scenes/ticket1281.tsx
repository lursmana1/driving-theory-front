import { ART } from "../art";
import { crossroad } from "../crossroad";
import { Officer } from "../people";
import { WHITE_CAR } from "../vehicles";

/**
 * Ticket 1281, copied from its photo: the officer faces left with his right arm forward, and we come from his left side. A no-entry sign
 * stands at the far road. The same car shows the directions.
 */
export default crossroad({
  lanes: [84, 78],
  scale: 0.76,
  arms: {
    n: {},
    e: { centre: "solid", crosswalk: true },
    s: { centre: "solid", crosswalk: true },
    w: { centre: "solid", crosswalk: true },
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
      <g transform="translate(622 146)">
        <circle r={22} fill={ART.signRed} stroke={ART.white} strokeWidth={3} />
        <path d="M-13 0H13" stroke={ART.white} strokeWidth={8} />
      </g>
      <Officer x={460} y={178} facing="w" />
    </>
  ),
  vehicles: [
    {
      id: "right",
      ...WHITE_CAR,
      copyOf: "right",
      from: "s",
      to: "e",
      go: 1.8,
      mark: "go",
      label: { ka: "მარჯვნივ (D)", en: "Right (D)", ru: "Направо (D)" },
      caption: {
        ka: "მარეგულირებლის მარცხენა გვერდიდან ყველა მიმართულება ღიაა, მარჯვნივაც.",
        en: "From the officer's left side every direction is open, the right one too.",
        ru: "Со стороны левого бока регулировщика открыты все направления, в том числе направо.",
      },
    },
    {
      id: "left",
      ...WHITE_CAR,
      copyOf: "right",
      from: "s",
      to: "w",
      go: 4.5,
      mark: "go",
      label: { ka: "მარცხნივ (B)", en: "Left (B)", ru: "Налево (B)" },
      caption: {
        ka: "მარცხნივ მოხვევაც ნებადართულია.",
        en: "Turning left is allowed too.",
        ru: "Поворот налево тоже разрешён.",
      },
    },
    {
      id: "back",
      ...WHITE_CAR,
      copyOf: "right",
      from: "s",
      to: "s",
      go: 7.2,
      mark: "go",
      label: { ka: "მობრუნება (A)", en: "U-turn (A)", ru: "Разворот (A)" },
      caption: {
        ka: "ამ სიგნალზე მობრუნებაც შეგიძლია.",
        en: "You may also make a U-turn at this signal.",
        ru: "На этот сигнал можно и развернуться.",
      },
    },
    {
      id: "straight",
      ...WHITE_CAR,
      copyOf: "right",
      from: "s",
      to: "n",
      numberRight: true,
      stays: true,
      go: 12,
      mark: "stop",
      label: { ka: "პირდაპირ (C)", en: "Straight on (C)", ru: "Прямо (C)" },
      caption: {
        ka: "პირდაპირ ნიშანი „შესვლა აკრძალულია“ დგას, სიგნალი კი მას არ აუქმებს.",
        en: "There is a no-entry sign ahead, and the signal doesn't cancel it.",
        ru: "Впереди знак «Въезд запрещён», а сигнал его не отменяет.",
      },
    },
  ],
});
