import { crossroad } from "../crossroad";
import { TROLLEYBUS } from "../placesI";
import { BUS, WHITE_CAR } from "../vehicles";

/**
 * Ticket 94, copied from its photo: the plate under our main-road sign shows the main road from us to the right. The bus and we are on it;
 * the bus is on our right. The trolleybus comes from the secondary road.
 */
export default crossroad({
  lanes: [62, 72],
  scale: 0.68,
  arms: {
    n: { sign: "giveWay" },
    e: { crosswalk: true, sign: "main" },
    s: { in: 2, out: 2, centre: "solid", crosswalk: true, sign: "main" },
    w: { sign: "giveWay" },
  },
  main: ["s", "e"],
  plate: true,
  buildings: [
    [0, 0, 300, 100],
    [720, 0, 286, 120],
  ],
  trees: [
    [340, 40, 24],
    [680, 40, 24],
    [120, 450, 30],
    [890, 450, 30],
  ],
  vehicles: [
    {
      id: "bus",
      ...BUS,
      from: "e",
      to: "w",
      go: 0,
      label: { ka: "ავტობუსი", en: "Bus", ru: "Автобус" },
      caption: {
        ka: "ავტობუსი მთავარ გზაზეა და მასზე მარჯვნიდან არავინ უახლოვდება: პირველი გადის.",
        en: "The bus is on the main road with nobody on its right there: it goes first.",
        ru: "Автобус на главной, и справа на ней никого нет: он едет первым.",
      },
    },
    {
      id: "car",
      ...WHITE_CAR,
      from: "s",
      to: "w",
      go: 3,
      label: { ka: "მსუბუქი", en: "Car", ru: "Легковой" },
      caption: {
        ka: "მსუბუქიც მთავარ გზაზეა, მაგრამ მარჯვნიდან მომავალ ავტობუსს უთმობს.",
        en: "The car is on the main road too, but gives way to the bus on its right.",
        ru: "Легковой тоже на главной, но уступает автобусу справа.",
      },
    },
    {
      id: "trolleybus",
      ...TROLLEYBUS,
      from: "w",
      to: "e",
      go: 5.8,
      label: { ka: "ტროლეიბუსი", en: "Trolleybus", ru: "Троллейбус" },
      caption: {
        ka: "ტროლეიბუსი მეორეხარისხოვან გზაზეა, ამიტომ ორივეს უთმობს.",
        en: "The trolleybus is on the secondary road, so it gives way to both.",
        ru: "Троллейбус на второстепенной, поэтому уступает обоим.",
      },
    },
  ],
});
