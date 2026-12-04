import { ART } from "../art";
import { crossroad } from "../crossroad";
import { BUS, GREY_CAR } from "../vehicles";

/**
 * Ticket 23, copied from its photo: green has just come on for us. The bus is already in the junction (its light is red now) and finishes
 * crossing it. All four lanes of our road lead towards the junction; an island divides the road on the right.
 */
export default crossroad({
  lanes: [62, 72],
  scale: 0.7,
  arms: {
    n: { in: 0, out: 4, crosswalk: true },
    e: { crosswalk: true },
    s: { in: 4, out: 0, dividers: "solid", crosswalk: true, stop: "line", sign: "main", light: "green" },
    w: { light: "red" },
  },
  centreY: 220,
  surface: (
    <rect
      x={825}
      y={213}
      width={200}
      height={14}
      rx={7}
      fill={ART.pavement}
      stroke={ART.white}
      strokeWidth={4}
      strokeDasharray="14 10"
    />
  ),
  buildings: [
    [0, 0, 400, 90],
    [850, 350, 120, 90],
  ],
  trees: [
    [440, 100, 24],
    [300, 410, 30],
    [840, 50, 30],
    [940, 70, 28],
  ],
  vehicles: [
    {
      id: "bus",
      ...BUS,
      from: "w",
      to: "e",
      ahead: 90,
      go: 0,
      label: { ka: "ავტობუსი", en: "Bus", ru: "Автобус" },
      caption: {
        ka: "ავტობუსი უკვე გზაჯვარედინზეა, ამიტომ ჯერ ის ამთავრებს გადასვლას.",
        en: "The bus is already in the junction, so it finishes crossing first.",
        ru: "Автобус уже на перекрёстке, поэтому сначала он завершает проезд.",
      },
    },
    {
      id: "car",
      ...GREY_CAR,
      from: "s",
      to: "e",
      lane: 4,
      go: 2.8,
      label: { ka: "მსუბუქი", en: "Car", ru: "Легковой" },
      caption: {
        ka: "მსუბუქს მწვანე აენთო, მაგრამ ჯერ ავტობუსი უნდა გაატაროს.",
        en: "The car has just got green, but it has to let the bus pass first.",
        ru: "Легковому загорелся зелёный, но сначала он должен пропустить автобус.",
      },
    },
  ],
});
