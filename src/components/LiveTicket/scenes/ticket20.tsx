import { crossroad } from "../crossroad";
import { MAN_WHITE, WOMAN_DARK } from "../people";
import { MOTORCYCLE, RED_CAR, truck } from "../vehicles";

/**
 * Ticket 20, copied from its photo: a T-junction without signs or lights. Two people are on the crosswalk of the left road, and all three
 * drivers have to cross it: the motorcycle and the truck turn into that road, the red car leaves it.
 */
export default crossroad({
  lanes: [88, 80],
  scale: 0.75,
  arms: {
    n: { centre: "solid", crosswalk: true },
    s: { centre: "solid", crosswalk: true },
    w: { centre: "solid", crosswalk: true },
  },
  centreY: 230,
  buildings: [
    [0, 0, 290, 96],
    [760, 0, 246, 120],
  ],
  trees: [
    [650, 40, 24],
    [650, 170, 24],
    [700, 420, 32],
  ],
  vehicles: [
    {
      id: "white",
      ...MAN_WHITE,
      walks: "w",
      from: "n",
      ahead: 46,
      shift: -17,
      go: 0,
      label: { ka: "ქვეითები", en: "Pedestrians", ru: "Пешеходы" },
      caption: {
        ka: "სამივე მძღოლი ამ გადასასვლელს კვეთს, ამიტომ ჯერ ხალხს ატარებს.",
        en: "All three drivers have to cross this crosswalk, so they let the people pass first.",
        ru: "Всем троим нужно проехать через этот переход, поэтому сначала проходят люди.",
      },
    },
    {
      id: "dark",
      ...WOMAN_DARK,
      walks: "w",
      from: "s",
      ahead: 70,
      shift: 17,
      numberRight: true,
      go: 0,
    },
    {
      id: "moto",
      ...MOTORCYCLE,
      from: "n",
      to: "w",
      go: 3.2,
      label: { ka: "სამივე", en: "All three", ru: "Все трое" },
      caption: {
        ka: "გადასასვლელი თავისუფალია, ახლა სამივე მძღოლი აგრძელებს გზას.",
        en: "The crosswalk is clear: now all three drivers can go.",
        ru: "Переход свободен: теперь могут ехать все трое.",
      },
    },
    {
      id: "red",
      ...RED_CAR,
      from: "w",
      to: "s",
      go: 3.2,
    },
    {
      id: "truck",
      ...truck({ cab: "#8a8f95", bed: "#a4a9ae", inside: "#8a8f95", box: true }),
      from: "s",
      to: "w",
      go: 4.6,
    },
  ],
});
