import { crossroad } from "../crossroad";
import { MAN_DARK, MAN_WHITE, WOMAN_DARK } from "../people";
import { POLICE, RED_CAR } from "../vehicles";

/**
 * Ticket 21, copied from its photo: we and the far side have green. The police car has its beacon and siren on and turns into the same
 * road as the red car, where people are on the crosswalk.
 */
export default crossroad({
  lanes: [52, 80],
  scale: 0.68,
  arms: {
    n: { in: 3, out: 3, centre: "double", dividers: "solid", crosswalk: true, stop: "line", light: "green" },
    e: { centre: "solid", crosswalk: true },
    s: { in: 3, out: 3, centre: "double", dividers: "solid", stop: "line", light: "greenRight" },
    w: {},
  },
  buildings: [[760, 0, 246, 100]],
  trees: [
    [290, 40, 26],
    [290, 130, 24],
    [710, 40, 24],
    [60, 130, 28],
    [170, 120, 26],
    [790, 430, 30],
    [900, 410, 26],
  ],
  vehicles: [
    {
      id: "police",
      ...POLICE,
      from: "n",
      to: "e",
      go: 0,
      label: { ka: "პოლიცია, ქვეითები", en: "Police, pedestrians", ru: "Полиция, пешеходы" },
      caption: {
        ka: "წითელი უთმობს ქვეითებს და პოლიციას, რომელსაც ციმციმა უნთია.",
        en: "The red car gives way to the people on the crosswalk and to the police with its beacon on.",
        ru: "Красный уступает пешеходам на переходе и полиции с включённым маячком.",
      },
    },
    {
      id: "man",
      ...MAN_WHITE,
      walks: "e",
      from: "s",
      ahead: 70,
      numberRight: true,
      go: 0,
    },
    {
      id: "pair1",
      ...MAN_DARK,
      walks: "e",
      from: "s",
      ahead: 122,
      beyond: 80,
      shift: -17,
      go: 0,
    },
    {
      id: "pair2",
      ...WOMAN_DARK,
      walks: "e",
      from: "s",
      ahead: 132,
      beyond: 80,
      shift: 17,
      numberRight: true,
      go: 0,
    },
    {
      id: "red",
      ...RED_CAR,
      from: "s",
      to: "e",
      lane: 3,
      go: 3,
      label: { ka: "წითელი", en: "Red", ru: "Красный" },
      caption: {
        ka: "მწვანე შუქის მიუხედავად, წითელი ჯერ ორივეს ატარებს და მერე უხვევს.",
        en: "Even at green, the red car lets both pass before it turns.",
        ru: "Даже на зелёный красный сначала пропускает и тех и других, потом поворачивает.",
      },
    },
  ],
});
