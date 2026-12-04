import { ART } from "../art";
import { crossroad } from "../crossroad";
import { Officer } from "../people";
import { POLICE, RED_CAR, truck } from "../vehicles";

/**
 * Ticket 199, copied from its photo: the officer faces us with his right arm forward. The red car comes from his left side, the truck from
 * his chest side, the police car (beacon and siren on) from behind him. A strip of grass divides our road.
 */
export default crossroad({
  lanes: [58, 78],
  scale: 0.68,
  arms: {
    n: { in: 2, out: 2, centre: "solid", crosswalk: true, stop: "line" },
    e: { centre: "solid", crosswalk: true, sign: "giveWay" },
    s: { in: 3, out: 2, dividers: "none", crosswalk: true, stop: "line", sign: "main", light: "off" },
    w: {},
  },
  grass: [[760, 400, 246, 142]],
  buildings: [[740, 0, 266, 84]],
  trees: [
    [80, 80, 30],
    [220, 90, 30],
    [330, 50, 24],
    [690, 50, 24],
    [860, 470, 32],
  ],
  surface: (
    <>
      <rect x={506} y={420} width={52} height={140} rx={10} fill={ART.grass} stroke={ART.kerb} strokeWidth={6} />
      <path d="M619 418V552" stroke={ART.marking} strokeWidth={5} />
      <Officer x={492} y={290} facing="s" />
    </>
  ),
  vehicles: [
    {
      id: "red",
      ...RED_CAR,
      from: "e",
      to: "w",
      go: 0,
      mark: "go",
      label: { ka: "წითელი, სატვირთო", en: "Red, truck", ru: "Красный, грузовик" },
      caption: {
        ka: "წითელი მარეგულირებლის მარცხნიდან პირდაპირ მიდის, სატვირთო მკერდიდან მარჯვნივ.",
        en: "Red goes straight on from the officer's left side, the truck turns right from his chest side.",
        ru: "Красный едет прямо со стороны левого бока регулировщика, грузовик со стороны груди направо.",
      },
    },
    {
      id: "truck",
      ...truck({ cab: "#2f6fc4" }),
      from: "s",
      to: "e",
      lane: 3,
      go: 0,
    },
    {
      id: "police",
      ...POLICE,
      from: "n",
      to: "s",
      stays: true,
      go: 4,
      mark: "stop",
      label: { ka: "პოლიცია", en: "Police", ru: "Полиция" },
      caption: {
        ka: "პოლიცია ზურგის მხრიდან მოდის, ციმციმა კი მარეგულირებლის სიგნალს არ აუქმებს.",
        en: "The police car comes from behind him, and a beacon doesn't overrule the officer.",
        ru: "Полиция едет со стороны спины, а маячок не отменяет сигнал регулировщика.",
      },
    },
  ],
});
