import { crossroad } from "../crossroad";
import { MOPED, WHITE_CAR } from "../vehicles";

/**
 * Ticket 8, copied from its photo: a T-junction under a wall. The motorcycle has green; the white car has red with a green arrow to
 * the right, so it turns only after the motorcycle has passed.
 */
export default crossroad({
  lanes: [80, 76],
  scale: 0.8,
  arms: {
    e: { centre: "solid" },
    s: { centre: "solid", crosswalk: true, stop: "line", light: "redRight" },
    w: { centre: "solid", stop: "line", light: "green" },
  },
  buildings: [[0, 0, 1006, 60]],
  grass: [
    [0, 330, 300, 212],
    [706, 330, 300, 212],
  ],
  trees: [
    [80, 40, 30],
    [720, 46, 34],
    [900, 40, 28],
  ],
  vehicles: [
    {
      id: "moto",
      ...MOPED,
      from: "w",
      to: "e",
      go: 0,
      label: { ka: "მოტოციკლი", en: "Motorcycle", ru: "Мотоцикл" },
      caption: {
        ka: "მოტოციკლს მწვანე უნთია და პირდაპირ მიდის, ამიტომ პირველი გადის.",
        en: "The motorcycle has green and goes straight on, so it goes first.",
        ru: "У мотоцикла зелёный, и он едет прямо, поэтому он первый.",
      },
    },
    {
      id: "car",
      ...WHITE_CAR,
      from: "s",
      to: "e",
      go: 2.4,
      label: { ka: "მსუბუქი", en: "Car", ru: "Легковой" },
      caption: {
        ka: "მსუბუქს წითელთან ერთად მწვანე ისარი უნთია, ამიტომ მოტოციკლს გზას უთმობს.",
        en: "The car has red with a green arrow, so it gives way to the motorcycle.",
        ru: "У легкового красный и зелёная стрелка, поэтому он уступает мотоциклу.",
      },
    },
  ],
});
