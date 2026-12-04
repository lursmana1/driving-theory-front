import { crossroad } from "../crossroad";
import { Officer } from "../people";
import { BLUE_CAR, POLICE } from "../vehicles";

/**
 * Ticket 1024, copied from its photo: the officer faces us with both arms out. The blue car comes from his left side and wants to turn left,
 * the police car (beacon and siren on) comes from his chest side.
 */
export default crossroad({
  lanes: [66, 80],
  scale: 0.74,
  arms: {
    n: { in: 2, out: 2, crosswalk: true, sign: "main" },
    e: { centre: "solid", crosswalk: true, sign: "giveWay" },
    s: { in: 2, out: 2, centre: "solid", dividers: "solid", crosswalk: true, stop: "line", sign: "main" },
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
  surface: <Officer x={440} y={262} facing="s" arms="out" />,
  vehicles: [
    {
      id: "blue",
      ...BLUE_CAR,
      from: "e",
      to: "s",
      stays: true,
      go: 0,
      mark: "stop",
      label: { ka: "ლურჯი", en: "Blue", ru: "Синий" },
      caption: {
        ka: "მარეგულირებლის გვერდიდან მარცხნივ მოხვევა აკრძალულია, ლურჯი კი იქით უხვევს.",
        en: "From the officer's side you may only go straight on or right, and the blue car turns left.",
        ru: "Со стороны бока регулировщика можно только прямо и направо, а синий поворачивает налево.",
      },
    },
    {
      id: "police",
      ...POLICE,
      from: "s",
      to: "n",
      lane: 2,
      toLane: 2,
      stays: true,
      go: 4,
      mark: "stop",
      label: { ka: "პოლიცია", en: "Police", ru: "Полиция" },
      caption: {
        ka: "პოლიცია მკერდის მხრიდანაა, ციმციმა კი მარეგულირებლის სიგნალს არ აუქმებს.",
        en: "The police car comes from his chest side, and a beacon doesn't overrule the officer.",
        ru: "Полиция едет со стороны груди, а маячок не отменяет сигнал регулировщика.",
      },
    },
  ],
});
