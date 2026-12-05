import { crossroad } from "../crossroad";
import { CYCLE_STREET } from "../placesL";
import { BUS, GREY_CAR, MOTORCYCLE } from "../vehicles";

/**
 * Ticket 124, copied from its photo: main road left to right, give-way signs on the far road and ours (triangles on our lane). The bus drives
 * straight on from the far road, the grey car (us) turns back.
 */
export default crossroad({
  ...CYCLE_STREET,
  scale: 0.8,
  arms: {
    n: { centre: "dashed", crosswalk: true, sign: "giveWay" },
    e: { centre: "solid", crosswalk: true, sign: "main" },
    s: { centre: "solid", crosswalk: true, stop: "teeth", sign: "giveWay" },
    w: { centre: "solid", crosswalk: true, sign: "main" },
  },
  main: ["w", "e"],
  vehicles: [
    {
      id: "moto",
      ...MOTORCYCLE,
      from: "e",
      to: "w",
      go: 0,
      label: { ka: "მოტოციკლი", en: "Motorcycle", ru: "Мотоцикл" },
      caption: {
        ka: "მოტოციკლი მთავარ გზაზეა, ამიტომ ავტობუსიც და მსუბუქიც მას უთმობს.",
        en: "The motorcycle is on the main road, so both the bus and the car give way to it.",
        ru: "Мотоцикл на главной дороге, поэтому и автобус, и легковой уступают ему.",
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
        ka: "ავტობუსი მსუბუქს არ უთმობს: პირდაპირ მიდის, მსუბუქი კი მობრუნდება.",
        en: "The bus doesn't give way to the car: it goes straight on, the car turns back.",
        ru: "Автобус не уступает легковому: он едет прямо, а легковой разворачивается.",
      },
    },
    {
      id: "car",
      ...GREY_CAR,
      from: "s",
      to: "s",
      go: 5.4,
      label: { ka: "მსუბუქი", en: "Car", ru: "Легковой" },
      caption: {
        ka: "მობრუნებისას მსუბუქი უთმობს შემხვედრ ავტობუსს, რომელიც პირდაპირ მიდის.",
        en: "Turning back, the car gives way to the bus coming straight on from the opposite way.",
        ru: "При развороте легковой уступает автобусу, едущему прямо навстречу.",
      },
    },
  ],
});
