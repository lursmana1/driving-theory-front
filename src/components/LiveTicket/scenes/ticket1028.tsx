import { crossroad } from "../crossroad";
import { GREY_CAR, POLICE } from "../vehicles";

/**
 * Ticket 1028, copied from its photo: a T-junction, no signs; the police car goes first because of its beacon and siren.
 */
export default crossroad({
  lanes: [62, 76],
  scale: 0.74,
  arms: {
    n: { in: 2, out: 2, crosswalk: true },
    s: { in: 2, out: 2, centre: "solid", crosswalk: true },
    w: { crosswalk: true },
  },
  buildings: [
    [0, 0, 290, 106],
    [712, 0, 294, 106],
  ],
  trees: [
    [330, 40, 26],
    [680, 40, 28],
    [200, 440, 32],
    [860, 450, 30],
  ],
  vehicles: [
    {
      id: "police",
      ...POLICE,
      from: "w",
      to: "n",
      go: 0,
      label: { ka: "პოლიცია", en: "Police", ru: "Полиция" },
      caption: {
        ka: "ციმციმა და ხმოვანი სიგნალი ჩართულია: პოლიციას ყველა უთმობს.",
        en: "The police car has its beacon and siren on: everyone gives way to it.",
        ru: "У полиции включены маячок и сирена: ей уступают все.",
      },
    },
    {
      id: "car",
      ...GREY_CAR,
      from: "s",
      to: "n",
      go: 2.4,
      label: { ka: "მსუბუქი", en: "Car", ru: "Легковой" },
      caption: {
        ka: "მსუბუქმა პოლიცია გაატარა და ახლა თავად გადის.",
        en: "The car has let the police car pass and now goes itself.",
        ru: "Легковой пропустил полицию и теперь едет сам.",
      },
    },
  ],
});
