import { crossroad } from "../crossroad";
import { BUS, MOTORCYCLE, WHITE_CAR } from "../vehicles";

/**
 * Ticket 1645, copied from its photo: the plate under the main-road sign shows the main road bending from us to the right, so only the
 * white car is on it. The motorcycle and the bus are equal between themselves, and the motorcycle is on the bus's right.
 */
export default crossroad({
  lanes: [80, 76],
  scale: 0.8,
  arms: {
    n: { centre: "solid", crosswalk: true, sign: "giveWay" },
    e: { crosswalk: true, sign: "main" },
    s: { centre: "solid", crosswalk: true, sign: "main" },
    w: { crosswalk: true, sign: "giveWay" },
  },
  main: ["s", "e"],
  plate: true,
  buildings: [
    [0, 0, 290, 106],
    [712, 0, 294, 106],
  ],
  trees: [
    [120, 470, 40],
    [664, 36, 24],
  ],
  vehicles: [
    {
      id: "car",
      ...WHITE_CAR,
      from: "e",
      to: "s",
      go: 0,
      label: { ka: "მსუბუქი", en: "Car", ru: "Легковой" },
      caption: {
        ka: "მთავარი გზა აქ უხვევს. მსუბუქი მასზე მოძრაობს, ამიტომ პირველი გადის.",
        en: "The main road bends here. The car drives along it, so it goes first.",
        ru: "Главная дорога здесь поворачивает. Легковой едет по ней, поэтому он первый.",
      },
    },
    {
      id: "moto",
      ...MOTORCYCLE,
      from: "w",
      to: "e",
      go: 2.6,
      label: { ka: "მოტოციკლი", en: "Motorcycle", ru: "Мотоцикл" },
      caption: {
        ka: "მოტოციკლი მხოლოდ მსუბუქს უთმობს: ავტობუსისთვის ის მარჯვნიდან მოდის.",
        en: "The motorcycle gives way only to the car: it comes from the bus's right.",
        ru: "Мотоцикл уступает только легковому: для автобуса он приближается справа.",
      },
    },
    {
      id: "bus",
      ...BUS,
      from: "n",
      to: "s",
      go: 5.0,
      label: { ka: "ავტობუსი", en: "Bus", ru: "Автобус" },
      caption: {
        ka: "ავტობუსის მარჯვნივ მოტოციკლია, მთავარ გზაზე კი მსუბუქი, ამიტომ ბოლოს გადის.",
        en: "The motorcycle is on the bus's right and the car is on the main road, so the bus goes last.",
        ru: "Справа от автобуса мотоцикл, а на главной легковой, поэтому автобус последний.",
      },
    },
  ],
});
