import { crossroad } from "../crossroad";
import { GREEN_TRACTOR } from "../farm";
import { BLUE_CAR, BUS, POLICE } from "../vehicles";

/**
 * Ticket 1587, copied from its photo: the plate under our give-way sign shows the main road bending from the left to the far side. The police
 * car (us) has its beacon and siren on; the bus comes from the left, the tractor from the far road. The blue car on the right only stands.
 */
export default crossroad({
  lanes: [84, 76],
  scale: 0.7,
  arms: {
    n: { centre: "dashed", sign: "main" },
    e: { centre: "solid", crosswalk: true, sign: "giveWay" },
    s: { centre: "solid", crosswalk: true, sign: "giveWay" },
    w: { centre: "solid", crosswalk: true, sign: "main" },
  },
  main: ["w", "n"],
  plate: true,
  buildings: [
    [0, 0, 380, 110],
    [640, 0, 366, 100],
  ],
  trees: [
    [880, 140, 26],
    [940, 440, 30],
    [120, 450, 30],
  ],
  standing: [{ art: BLUE_CAR.art, arm: "e", at: 230 }],
  vehicles: [
    {
      id: "police",
      ...POLICE,
      from: "s",
      to: "n",
      go: 0,
      label: { ka: "ოპერატიული", en: "Police car", ru: "Полиция" },
      caption: {
        ka: "ოპერატიულ ავტომობილს ციმციმა და ხმოვანი სიგნალი აქვს: ყველა მას უთმობს.",
        en: "The police car has its blue beacon and siren on: everyone gives way to it.",
        ru: "У полицейской машины включены маячок и сирена: все её пропускают.",
      },
    },
    {
      id: "bus",
      ...BUS,
      from: "w",
      to: "e",
      go: 2.6,
      label: { ka: "ავტობუსი", en: "Bus", ru: "Автобус" },
      caption: {
        ka: "ავტობუსი უთმობს მხოლოდ ოპერატიულ ავტომობილს: ტრაქტორი მარცხნიდან მოდის.",
        en: "The bus gives way only to the police car: the tractor comes from its left.",
        ru: "Автобус уступает только полиции: трактор едет слева.",
      },
    },
    {
      id: "tractor",
      ...GREEN_TRACTOR,
      from: "n",
      to: "e",
      go: 5.4,
      label: { ka: "ტრაქტორი", en: "Tractor", ru: "Трактор" },
      caption: {
        ka: "ტრაქტორი ბოლოს გადის: მთავარ გზაზე ავტობუსი მას მარჯვნიდან უახლოვდება.",
        en: "The tractor goes last: on the main road the bus comes from its right.",
        ru: "Трактор едет последним: на главной автобус приближается к нему справа.",
      },
    },
  ],
});
