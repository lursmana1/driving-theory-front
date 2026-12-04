import { crossroad } from "../crossroad";
import { BUS, CREAM_CAR, QUAD } from "../vehicles";

/**
 * Ticket 26, copied from its photo: a T-junction; our road leaves a living street (the blue crossed-out sign), so we give way to
 * everyone. The bus turning left gives way to the quad bike.
 */
export default crossroad({
  lanes: [84, 80],
  scale: 0.8,
  arms: {
    e: { centre: "dashed" },
    s: { sign: "zoneEnd" },
    w: { centre: "dashed" },
  },
  centreY: 230,
  grass: [
    [0, 0, 1006, 120],
    [0, 400, 250, 142],
  ],
  trees: [
    [60, 60, 34],
    [180, 50],
    [300, 70, 32],
    [430, 50],
    [560, 66, 34],
    [690, 46],
    [810, 70, 32],
    [930, 50, 34],
    [800, 400, 34],
  ],
  vehicles: [
    {
      id: "quad",
      ...QUAD,
      from: "w",
      to: "e",
      go: 0,
      label: { ka: "კვადროციკლი", en: "Quad bike", ru: "Квадроцикл" },
      caption: {
        ka: "ავტობუსი მარცხნივ უხვევს, ამიტომ ჯერ პირდაპირ მიმავალი კვადროციკლი გადის.",
        en: "The quad bike goes straight on and the bus turns left, so the quad bike goes before it.",
        ru: "Квадроцикл едет прямо, а автобус поворачивает налево, поэтому сначала едет квадроцикл.",
      },
    },
    {
      id: "bus",
      ...BUS,
      from: "e",
      to: "s",
      go: 2.4,
      label: { ka: "ავტობუსი", en: "Bus", ru: "Автобус" },
      caption: {
        ka: "ავტობუსმა კვადროციკლს დაუთმო. ახლა გზა თავისუფალია და ავტობუსი გადის.",
        en: "The bus only had to give way to the quad bike. Now the way is clear and it goes.",
        ru: "Автобус должен был уступить только квадроциклу. Теперь путь свободен, и он едет.",
      },
    },
    {
      id: "car",
      ...CREAM_CAR,
      from: "s",
      to: "w",
      go: 4.8,
      label: { ka: "მსუბუქი", en: "Car", ru: "Легковой" },
      caption: {
        ka: "საცხოვრებელი ზონიდან გამომავალი ყველას უთმობს, ამიტომ მსუბუქი ბოლოს გადის.",
        en: "Leaving a residential area you give way to everyone, so the car goes last.",
        ru: "При выезде из жилой зоны нужно уступить всем, поэтому легковой едет последним.",
      },
    },
  ],
});
