import { crossroad } from "../crossroad";
import { BUS, MOTORCYCLE, truck, WHITE_CAR } from "../vehicles";

/**
 * Ticket 1638, copied from its photo: the plate under the give-way sign shows the main road bending from the left to the far side, so
 * the motorcycle and the bus are on it and the motorcycle is on the bus's right. The pickup (us) has the white car on its right.
 */
export default crossroad({
  lanes: [80, 76],
  scale: 0.8,
  arms: {
    n: { centre: "double", crosswalk: true, sign: "main" },
    e: { crosswalk: true, sign: "giveWay" },
    s: { centre: "solid", crosswalk: true, sign: "giveWay" },
    w: { crosswalk: true, sign: "main" },
  },
  main: ["w", "n"],
  plate: true,
  grass: [
    [0, 0, 300, 108],
    [706, 0, 300, 108],
    [0, 420, 300, 122],
  ],
  trees: [
    [80, 40, 30],
    [220, 60, 28],
    [780, 50, 28],
    [920, 40, 30],
  ],
  vehicles: [
    {
      id: "moto",
      ...MOTORCYCLE,
      from: "w",
      to: "e",
      go: 0,
      label: { ka: "მოტოციკლი", en: "Motorcycle", ru: "Мотоцикл" },
      caption: {
        ka: "მთავარი გზა აქ უხვევს. მოტოციკლი მასზე პირდაპირ მიდის და არავის უთმობს.",
        en: "The main road bends here. The motorcycle goes straight along it and gives way to nobody.",
        ru: "Главная дорога здесь поворачивает. Мотоцикл едет по ней прямо и никому не уступает.",
      },
    },
    {
      id: "bus",
      ...BUS,
      from: "n",
      to: "s",
      go: 2.4,
      label: { ka: "ავტობუსი", en: "Bus", ru: "Автобус" },
      caption: {
        ka: "ავტობუსიც მთავარ გზაზეა, მაგრამ მოტოციკლი მარჯვნიდან ჰყავს, ამიტომ მას უთმობს.",
        en: "The bus is on the main road too, but the motorcycle is on its right, so it gives way to it.",
        ru: "Автобус тоже на главной, но мотоцикл у него справа, поэтому он ему уступает.",
      },
    },
    {
      id: "car",
      ...WHITE_CAR,
      from: "e",
      to: "s",
      go: 5.0,
      label: { ka: "მსუბუქი", en: "Car", ru: "Легковой" },
      caption: {
        ka: "მსუბუქი მეორეხარისხოვან გზაზეა, ამიტომ მოტოციკლს და ავტობუსს უთმობს.",
        en: "The car is on the secondary road, so it gives way to the motorcycle and the bus.",
        ru: "Легковой на второстепенной дороге, поэтому уступает мотоциклу и автобусу.",
      },
    },
    {
      id: "truck",
      ...truck({ cab: "#e9ecef", bed: "#9aa1a8" }),
      from: "s",
      to: "n",
      go: 7.6,
      label: { ka: "სატვირთო", en: "Truck", ru: "Грузовик" },
      caption: {
        ka: "სატვირთოს მარჯვნივ მსუბუქია, მთავარ გზაზე კი მოტოციკლი, ამიტომ ბოლოს გადის.",
        en: "The car is on the truck's right and the motorcycle on the main road, so the truck goes last.",
        ru: "Справа от грузовика легковой, а на главной мотоцикл, поэтому грузовик последний.",
      },
    },
  ],
});
