import { crossroad } from "../crossroad";
import { BUS, POLICE_NO_BEACON } from "../vehicles";

/**
 * Ticket 1020, copied from its photo: the bus is on the main road, our police car has its beacon off. Our road has four lanes, the far one two,
 * so the police car moves over to the left in the junction.
 */
export default crossroad({
  lanes: [62, 58],
  scale: 0.68,
  arms: {
    n: { centre: "solid", crosswalk: true },
    e: { in: 2, out: 2, centre: "solid", crosswalk: true },
    s: { in: 2, out: 2, centre: "solid", sign: "giveWay" },
    w: { in: 2, out: 2, centre: "solid", sign: "main" },
  },
  main: ["e", "w"],
  buildings: [
    [0, 0, 330, 84],
    [680, 0, 326, 84],
  ],
  trees: [
    [60, 118, 24],
    [200, 118, 24],
    [370, 24, 22],
    [620, 40, 24],
    [840, 118, 24],
    [90, 470, 30],
  ],
  vehicles: [
    {
      id: "bus",
      ...BUS,
      from: "w",
      to: "e",
      lane: 2,
      toLane: 2,
      go: 0,
      label: { ka: "ავტობუსი", en: "Bus", ru: "Автобус" },
      caption: {
        ka: "ავტობუსი მთავარ გზაზეა, ამიტომ პირველი გადის.",
        en: "The bus is on the main road, so it goes first.",
        ru: "Автобус на главной дороге, поэтому едет первым.",
      },
    },
    {
      id: "police",
      ...POLICE_NO_BEACON,
      from: "s",
      to: "n",
      lane: 2,
      shifts: [[-130, 100, -62]],
      go: 2.6,
      label: { ka: "პოლიცია", en: "Police", ru: "Полиция" },
      caption: {
        ka: "პოლიციას ციმციმა გამორთული აქვს, ამიტომ სხვებივით ემორჩილება ნიშანს.",
        en: "The police car's beacon is off, so it obeys the sign like everyone else.",
        ru: "Маячок у полиции выключен, поэтому она подчиняется знаку, как все.",
      },
    },
  ],
});
