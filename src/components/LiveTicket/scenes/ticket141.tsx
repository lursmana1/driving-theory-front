import { crossroad } from "../crossroad";
import { BUS, WHITE_CAR } from "../vehicles";

/**
 * Ticket 141, copied from its photo: the traffic light works, so the signs don't count. We and the bus opposite have green; the bus turns
 * left.
 */
export default crossroad({
  lanes: [60, 80],
  scale: 0.7,
  arms: {
    n: { in: 2, out: 2, centre: "double", stop: "line", light: "green" },
    e: { crosswalk: true },
    s: { in: 2, out: 2, centre: "double", crosswalk: true, stop: "line", sign: "giveWay", light: "green" },
    w: {},
  },
  buildings: [
    [740, 0, 266, 90],
    [830, 420, 176, 122],
  ],
  trees: [
    [60, 110, 28],
    [180, 80, 30],
    [300, 40, 28],
    [690, 60, 26],
    [740, 420, 28],
  ],
  vehicles: [
    {
      id: "car",
      ...WHITE_CAR,
      from: "s",
      to: "n",
      go: 0,
      label: { ka: "მსუბუქი", en: "Car", ru: "Легковой" },
      caption: {
        ka: "მწვანე ორივეს უნთია, მაგრამ მსუბუქი პირდაპირ მიდის, ამიტომ პირველი გადის.",
        en: "Both have green, but the car goes straight on, so it goes first.",
        ru: "Зелёный горит обоим, но легковой едет прямо, поэтому он первый.",
      },
    },
    {
      id: "bus",
      ...BUS,
      from: "n",
      to: "e",
      go: 2.4,
      label: { ka: "ავტობუსი", en: "Bus", ru: "Автобус" },
      caption: {
        ka: "ავტობუსი მარცხნივ უხვევს, ამიტომ შემხვედრ ავტომობილს უთმობს.",
        en: "The bus turns left, so it gives way to the oncoming car.",
        ru: "Автобус поворачивает налево, поэтому уступает встречному автомобилю.",
      },
    },
  ],
});
