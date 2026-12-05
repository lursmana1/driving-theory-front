import { crossroad } from "../crossroad";
import { TRAM, VAN, truck } from "../vehicles";

/**
 * Ticket 465, copied from its photo: green both ways. When a light lets a tram and other vehicles go together, the tram has priority; then
 * the yellow van turning right, and last the truck turning left from the far side.
 */
export default crossroad({
  lanes: [62, 70],
  scale: 0.68,
  arms: {
    n: { centre: "solid", crosswalk: true, light: "green" },
    e: { in: 2, out: 2, centre: "solid", crosswalk: true },
    s: { in: 2, out: 2, centre: "solid", crosswalk: true, stop: "line", light: "green" },
    w: { crosswalk: true },
  },
  buildings: [
    [0, 0, 330, 100],
    [690, 0, 316, 90],
  ],
  trees: [
    [370, 40, 22],
    [640, 40, 22],
    [110, 460, 30],
    [890, 460, 30],
  ],
  vehicles: [
    {
      id: "tram",
      ...TRAM,
      from: "s",
      to: "e",
      toLane: 1,
      go: 0,
      label: { ka: "ტრამვაი", en: "Tram", ru: "Трамвай" },
      caption: {
        ka: "მწვანე ყველას უნთია, ასეთ დროს კი ტრამვაის უპირატესობა აქვს.",
        en: "Everyone has green, and then the tram has priority.",
        ru: "У всех зелёный, а в этом случае у трамвая преимущество.",
      },
    },
    {
      id: "yellow",
      ...VAN,
      from: "s",
      to: "e",
      lane: 2,
      toLane: 2,
      go: 3,
      label: { ka: "ყვითელი", en: "Yellow", ru: "Жёлтый" },
      caption: {
        ka: "ყვითელი მარჯვნივ უხვევს, სატვირთო კი მარცხნივ: ყვითელი ადრე გადის.",
        en: "The yellow van turns right and the truck turns left: the van goes first.",
        ru: "Жёлтый поворачивает направо, а грузовик налево: жёлтый едет раньше.",
      },
    },
    {
      id: "truck",
      ...truck({ cab: "#2f6fc4", bed: "#2f6fc4", inside: "#2558a0", box: true }),
      from: "n",
      to: "e",
      go: 5.8,
      label: { ka: "სატვირთო", en: "Truck", ru: "Грузовик" },
      caption: {
        ka: "სატვირთო მწვანეზე მარცხნივ უხვევს და საპირისპიროდან მომავალ ორივეს უთმობს.",
        en: "The truck turns left on green and gives way to both oncoming vehicles.",
        ru: "Грузовик поворачивает налево на зелёный и уступает обоим встречным.",
      },
    },
  ],
});
