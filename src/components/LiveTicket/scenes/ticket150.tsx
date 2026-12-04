import { crossroad } from "../crossroad";
import { MAN_BLUE, WOMAN_ORANGE } from "../people";
import { BLUE_CAR } from "../vehicles";

/**
 * Ticket 150, copied from its photo: we have green with a green arrow to the right, and two people start over the road we turn into.
 */
export default crossroad({
  lanes: [84, 84],
  scale: 0.8,
  arms: {
    n: { centre: "solid", crosswalk: true, stop: "line" },
    e: { centre: "dashed", crosswalk: true, stop: "line" },
    s: { centre: "solid", crosswalk: true, stop: "line", sign: "giveWay", light: "greenRight" },
    w: {},
  },
  buildings: [
    [690, 0, 316, 110],
    [830, 430, 176, 112],
  ],
  trees: [
    [60, 120, 30],
    [180, 110, 34],
    [320, 40, 28],
    [650, 60, 24],
    [750, 400, 30],
  ],
  vehicles: [
    {
      id: "boy",
      ...MAN_BLUE,
      walks: "e",
      from: "s",
      ahead: 36,
      shift: -17,
      go: 0,
      label: { ka: "ქვეითები", en: "Pedestrians", ru: "Пешеходы" },
      caption: {
        ka: "მსუბუქი სწორედ ამ გადასასვლელისკენ უხვევს, ამიტომ ჯერ ქვეითებს ატარებს.",
        en: "The car turns towards this very crosswalk, so it lets the pedestrians pass first.",
        ru: "Легковой поворачивает как раз к этому переходу, поэтому сначала пропускает пешеходов.",
      },
    },
    {
      id: "woman",
      ...WOMAN_ORANGE,
      walks: "e",
      from: "s",
      ahead: 26,
      shift: 17,
      numberRight: true,
      go: 0,
    },
    {
      id: "car",
      ...BLUE_CAR,
      from: "s",
      to: "e",
      go: 3,
      label: { ka: "მსუბუქი", en: "Car", ru: "Легковой" },
      caption: {
        ka: "მწვანე შუქი მოხვევის უფლებას იძლევა, მაგრამ მხოლოდ ქვეითების შემდეგ.",
        en: "Green lets the car turn, but only after the pedestrians.",
        ru: "Зелёный разрешает поворот, но только после пешеходов.",
      },
    },
  ],
});
