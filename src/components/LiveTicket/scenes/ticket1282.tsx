import { ART } from "../art";
import { crossroad } from "../crossroad";
import { Officer } from "../people";
import { RED_CAR } from "../vehicles";

/**
 * Ticket 1282, copied from its photo: the officer faces us and points to the road on the left, where a no-entry sign stands. The same car shows
 * the directions.
 */
export default crossroad({
  lanes: [84, 78],
  scale: 0.78,
  arms: {
    n: { centre: "dashed" },
    s: { centre: "dashed", crosswalk: true },
    w: { crosswalk: true },
  },
  grass: [[0, 400, 330, 142]],
  trees: [
    [60, 70, 34],
    [170, 90, 32],
    [290, 60, 32],
    [680, 80, 30],
    [690, 230, 32],
    [680, 400, 30],
    [830, 150, 34],
    [820, 340, 34],
  ],
  surface: (
    <>
      <g transform="translate(380 160)">
        <circle r={22} fill={ART.signRed} stroke={ART.white} strokeWidth={3} />
        <path d="M-13 0H13" stroke={ART.white} strokeWidth={8} />
      </g>
      <Officer x={490} y={176} facing="s" arms="point" />
    </>
  ),
  vehicles: [
    {
      id: "left",
      ...RED_CAR,
      copyOf: "left",
      from: "s",
      to: "w",
      go: 1.8,
      mark: "go",
      label: { ka: "მარცხნივ", en: "Left", ru: "Налево" },
      caption: {
        ka: "მარეგულირებელი მარცხნივ მიგითითებს, ამიტომ ამკრძალავი ნიშანი არ მოქმედებს.",
        en: "The officer points you to the left, so the no-entry sign doesn't count.",
        ru: "Регулировщик указывает тебе налево, поэтому запрещающий знак не действует.",
      },
    },
    {
      id: "back",
      ...RED_CAR,
      copyOf: "left",
      from: "s",
      to: "s",
      go: 4.5,
      mark: "go",
      label: { ka: "მობრუნება", en: "U-turn", ru: "Разворот" },
      caption: {
        ka: "როცა მარცხნივ მიგითითებს, მობრუნებაც შეგიძლია.",
        en: "When he points to the left, you may also make a U-turn.",
        ru: "Когда он указывает налево, можно и развернуться.",
      },
    },
    {
      id: "straight",
      ...RED_CAR,
      copyOf: "left",
      from: "s",
      to: "n",
      numberRight: true,
      stays: true,
      go: 9.3,
      mark: "stop",
      label: { ka: "პირდაპირ", en: "Straight on", ru: "Прямо" },
      caption: {
        ka: "პირდაპირ მარეგულირებელი არ გიშვებს.",
        en: "The officer doesn't let you go straight on.",
        ru: "Прямо регулировщик тебя не пускает.",
      },
    },
  ],
});
