import { crossroad } from "../crossroad";
import { BUS, TRAM, truck } from "../vehicles";

/**
 * Ticket 466, copied from its photo: the truck and the bus have green; our tram has red with a green arrow to the left. The bus turning left
 * gives way to the truck going straight on; the tram on the arrow gives way to both.
 */
export default crossroad({
  lanes: [64, 70],
  scale: 0.7,
  arms: {
    n: { crosswalk: true, light: "red" },
    e: { crosswalk: true, light: "green" },
    s: { centre: "solid", crosswalk: true, stop: "line", light: "redLeft" },
    w: { crosswalk: true, light: "green" },
  },
  buildings: [
    [0, 0, 330, 110],
    [680, 0, 326, 110],
  ],
  trees: [
    [370, 40, 22],
    [640, 40, 22],
    [110, 460, 30],
    [890, 460, 30],
  ],
  vehicles: [
    {
      id: "truck",
      ...truck({ cab: "#2f6fc4", bed: "#8a9199", inside: "#6b727a", box: true }),
      from: "w",
      to: "e",
      go: 0,
      label: { ka: "სატვირთო", en: "Truck", ru: "Грузовик" },
      caption: {
        ka: "სატვირთოს მწვანე უნთია და პირდაპირ მიდის, ამიტომ პირველი გადის.",
        en: "The truck has green and goes straight on, so it goes first.",
        ru: "У грузовика зелёный, и он едет прямо, поэтому первым.",
      },
    },
    {
      id: "bus",
      ...BUS,
      from: "e",
      to: "s",
      go: 3,
      label: { ka: "ავტობუსი", en: "Bus", ru: "Автобус" },
      caption: {
        ka: "ავტობუსი მწვანეზე მარცხნივ უხვევს და პირდაპირ მიმავალ სატვირთოს უთმობს.",
        en: "The bus turns left on green and gives way to the truck going straight on.",
        ru: "Автобус поворачивает налево на зелёный и уступает грузовику, едущему прямо.",
      },
    },
    {
      id: "tram",
      ...TRAM,
      from: "s",
      to: "w",
      go: 6.2,
      label: { ka: "ტრამვაი", en: "Tram", ru: "Трамвай" },
      caption: {
        ka: "ტრამვაის წითელთან ერთად მწვანე ისარი უნთია: ასე მოძრაობისას ტრამვაიც უთმობს.",
        en: "The tram has red with a green arrow: in this case even a tram must give way.",
        ru: "У трамвая красный и зелёная стрелка: при таком движении уступает и трамвай.",
      },
    },
  ],
});
