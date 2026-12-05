import { crossroad } from "../crossroad";
import { treeRow } from "../placesC";
import { CrosswalkSign } from "../placesD";
import { BusLaneRoadSign } from "../placesG";
import { GiveWaySign } from "../roadside";
import { CREAM_CAR } from "../vehicles";

/**
 * Ticket 486, copied from its photo: the sign shows two lanes to the left and a bus lane to the right on the road we meet. The
 * same car shows the three ways.
 */
export default crossroad({
  lanes: [70, 62],
  scale: 0.7,
  centreY: 206,
  arms: {
    e: { in: 2, out: 1, centre: "dashed", crosswalk: true },
    s: { centre: "solid", crosswalk: true, stop: "teeth" },
    w: { in: 1, out: 2, centre: "dashed" },
  },
  grass: [
    [0, 330, 210, 60],
    [780, 286, 226, 30],
  ],
  trees: [...treeRow(34), [860, 380, 34], [120, 470, 30], [300, 440, 28]],
  surface: (
    <>
      <GiveWaySign x={664} y={326} />
      <CrosswalkSign x={664} y={384} />
      <BusLaneRoadSign x={664} y={470} />
    </>
  ),
  vehicles: [
    {
      id: "a",
      ...CREAM_CAR,
      copyOf: "a",
      from: "s",
      to: "w",
      toLane: 2,
      go: 1.8,
      mark: "go",
      label: { ka: "მარჯვენა ზოლი (A)", en: "Right lane (A)", ru: "Правая полоса (A)" },
      caption: {
        ka: "A: ნიშანზე ორი ისარი მარცხნივაა მიმართული: ამ ზოლის დაკავება შეგიძლია.",
        en: "A: two arrows on the sign point to the left: you may take this lane.",
        ru: "A: две стрелки на знаке направлены влево: эту полосу занять можно.",
      },
    },
    {
      id: "b",
      ...CREAM_CAR,
      copyOf: "a",
      from: "s",
      to: "w",
      go: 5.8,
      mark: "go",
      label: { ka: "შუა ზოლი (B)", en: "Middle lane (B)", ru: "Средняя полоса (B)" },
      caption: {
        ka: "B: შუა ზოლიც შენი მიმართულებისაა, ამიტომ მასშიც შეგიძლია მოხვევა.",
        en: "B: the middle lane goes in your direction too, so you may turn into it.",
        ru: "B: средняя полоса тоже попутная, поэтому повернуть можно и на неё.",
      },
    },
    {
      id: "c",
      ...CREAM_CAR,
      copyOf: "a",
      from: "s",
      to: "w",
      // the lane on the other side of the centre line
      toLane: 0,
      stays: true,
      go: 9.8,
      mark: "stop",
      label: { ka: "ავტობუსის ზოლი (C)", en: "Bus lane (C)", ru: "Автобусная полоса (C)" },
      caption: {
        ka: "C: ეს ზოლი შემხვედრი სამარშრუტო ტრანსპორტისაა, ამიტომ იქ გასვლა აკრძალულია.",
        en: "C: this lane is for oncoming buses, so you must not turn into it.",
        ru: "C: это полоса для встречных автобусов, поворачивать на неё нельзя.",
      },
    },
  ],
});
