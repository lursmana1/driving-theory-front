import { crossroad } from "../crossroad";
import { RED_CAR, WHITE_CAR } from "../vehicles";

/**
 * Ticket 126, copied from its photo: both have green; the white car turns left across our way.
 */
export default crossroad({
  lanes: [50, 70],
  scale: 0.62,
  arms: {
    n: { in: 3, out: 3, light: "green" },
    e: {},
    s: { in: 3, out: 3, centre: "double", crosswalk: true, stop: "line", sign: "giveWay", light: "green" },
    w: {},
  },
  main: ["n", "e"],
  mainStep: -2, // never highlighted: the lights decide here
  plate: true,
  rails: [{ from: "w", to: "e" }, { from: "e", to: "w" }],
  buildings: [
    [0, 0, 240, 100],
    [770, 0, 236, 100],
  ],
  trees: [
    [300, 60, 30],
    [706, 60, 28],
    [100, 450, 34],
    [860, 450, 34],
  ],
  vehicles: [
    {
      id: "red",
      ...RED_CAR,
      from: "s",
      to: "n",
      lane: 2,
      toLane: 2,
      go: 0,
      label: { ka: "წითელი", en: "Red", ru: "Красный" },
      caption: {
        ka: "წითელი მწვანეზე პირდაპირ მიდის, ამიტომ პირველი გადის.",
        en: "The red car goes straight on at green, so it goes first.",
        ru: "Красный едет прямо на зелёный, поэтому он первый.",
      },
    },
    {
      id: "white",
      ...WHITE_CAR,
      from: "n",
      to: "e",
      go: 2.4,
      label: { ka: "თეთრი", en: "White", ru: "Белый" },
      caption: {
        ka: "თეთრსაც მწვანე უნთია, მაგრამ მარცხნივ უხვევს, ამიტომ შემხვედრს უთმობს.",
        en: "The white car has green too, but it turns left, so it gives way to oncoming traffic.",
        ru: "У белого тоже зелёный, но он поворачивает налево, поэтому уступает встречному.",
      },
    },
  ],
});
