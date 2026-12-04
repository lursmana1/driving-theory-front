import { crossroad } from "../crossroad";
import { GREY_CAR, MOTORCYCLE, POLICE_NO_BEACON } from "../vehicles";

/**
 * Ticket 1025, copied from its photo: the plate under our give-way sign shows the main road bending far side → right. The motorcycle and the grey car
 * are on it, the motorcycle on the grey car's right. The police car's beacon is off, so it has no priority.
 */
export default crossroad({
  lanes: [80, 76],
  scale: 0.8,
  arms: {
    n: { centre: "dashed", crosswalk: true, sign: "main" },
    e: { crosswalk: true, sign: "main" },
    s: { centre: "solid", crosswalk: true, sign: "giveWay" },
    w: { centre: "solid", crosswalk: true, sign: "giveWay" },
  },
  main: ["n", "e"],
  plate: true,
  buildings: [
    [0, 0, 300, 108],
    [690, 0, 316, 108],
    [830, 420, 176, 122],
  ],
  grass: [
    [300, 420, 80, 122],
  ],
  trees: [
    [346, 36, 24],
    [664, 36, 24],
    [860, 138, 24],
    [250, 480, 34],
  ],
  vehicles: [
    {
      id: "moto",
      ...MOTORCYCLE,
      from: "n",
      to: "e",
      go: 0,
      label: { ka: "მოტოციკლი", en: "Motorcycle", ru: "Мотоцикл" },
      caption: {
        ka: "მოტოციკლი მთავარ გზაზეა და რუხს მარჯვნიდან უახლოვდება, ამიტომ პირველი გადის.",
        en: "The motorcycle is on the main road and comes from the grey car's right, so it goes first.",
        ru: "Мотоцикл на главной дороге и приближается к серому справа, поэтому он первый.",
      },
    },
    {
      id: "grey",
      ...GREY_CAR,
      from: "e",
      to: "w",
      go: 2.4,
      label: { ka: "რუხი", en: "Grey", ru: "Серый" },
      caption: {
        ka: "რუხიც მთავარ გზაზეა, ამიტომ მოტოციკლის შემდეგ ის გადის.",
        en: "The grey car is on the main road too, so it goes next, before the police car.",
        ru: "Серый тоже на главной дороге, поэтому едет следующим, раньше полиции.",
      },
    },
    {
      id: "police",
      ...POLICE_NO_BEACON,
      from: "s",
      to: "n",
      go: 4.8,
      label: { ka: "პოლიცია", en: "Police", ru: "Полиция" },
      caption: {
        ka: "პოლიცია მეორეხარისხოვან გზაზეა და ციმციმა გამორთული აქვს, ამიტომ ბოლოს გადის.",
        en: "The police car is on the secondary road and its beacon is off, so it goes last.",
        ru: "Полиция на второстепенной дороге, и маячок выключен, поэтому она едет последней.",
      },
    },
  ],
});
