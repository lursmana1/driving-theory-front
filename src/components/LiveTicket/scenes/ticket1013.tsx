import { crossroad } from "../crossroad";
import { BUS, POLICE, truck } from "../vehicles";

/**
 * Ticket 1013, copied from its photo: we have green, the police car and the truck have red. The police car has its beacon and siren on and
 * escorts the truck, whose low beam is on; both turn left towards us.
 */
export default crossroad({
  lanes: [64, 80],
  scale: 0.7,
  arms: {
    n: { in: 2, out: 2, centre: "solid", crosswalk: true, stop: "line" },
    e: { centre: "solid", crosswalk: true, light: "red" },
    s: { in: 2, out: 2, centre: "solid", dividers: "solid", crosswalk: true, stop: "line", light: "green" },
    w: {},
  },
  centreY: 230,
  buildings: [
    [710, 0, 296, 70],
    [760, 400, 130, 110],
  ],
  trees: [
    [60, 90, 30],
    [170, 70, 32],
    [320, 40, 26],
    [670, 40, 22],
  ],
  vehicles: [
    {
      id: "police",
      ...POLICE,
      from: "e",
      to: "s",
      go: 0,
      label: { ka: "პოლიცია, სატვირთო", en: "Police, truck", ru: "Полиция, грузовик" },
      caption: {
        ka: "პოლიცია ციმციმითა და სირენით სატვირთოს მიაცილებს, ამიტომ ორივეს უთმობენ.",
        en: "The police car escorts the truck with its beacon and siren on, so both have priority.",
        ru: "Полиция с маячком и сиреной сопровождает грузовик, поэтому уступают обоим.",
      },
    },
    {
      id: "truck",
      ...truck({ cab: "#f0a81e" }),
      from: "e",
      to: "s",
      ahead: -115,
      go: 0,
    },
    {
      id: "bus",
      ...BUS,
      from: "s",
      to: "n",
      lane: 2,
      toLane: 2,
      go: 4.4,
      label: { ka: "ავტობუსი", en: "Bus", ru: "Автобус" },
      caption: {
        ka: "ავტობუსს მწვანე უნთია, მაგრამ ჯერ ორივე ავტომობილი უნდა გაატაროს.",
        en: "The bus has green, but it has to let both vehicles pass first.",
        ru: "Автобусу горит зелёный, но сначала он должен пропустить обе машины.",
      },
    },
  ],
});
