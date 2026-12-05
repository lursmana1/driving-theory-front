import { crossroad } from "../crossroad";
import { Officer, OfficerCloseUp } from "../people";
import { GREY_CAR, TRAM, truck } from "../vehicles";

/**
 * Ticket 46, copied from its photo: the officer holds one arm up, so everyone has to stop, the lorry at its green light too. A main-road sign
 * stands on our road; the tram comes towards us on its track.
 */
export default crossroad({
  lanes: [84, 78],
  scale: 0.7,
  arms: {
    n: { centre: "solid", crosswalk: true },
    e: { centre: "solid", crosswalk: true, light: "green" },
    s: { centre: "solid", crosswalk: true, sign: "main" },
    w: { centre: "solid", crosswalk: true },
  },
  buildings: [
    [0, 0, 330, 100],
    [690, 0, 316, 90],
  ],
  trees: [
    [370, 50, 26],
    [640, 50, 26],
    [860, 450, 30],
  ],
  surface: (
    <>
      <Officer x={455} y={262} facing="s" arms="up" />
      <OfficerCloseUp x={150} y={430} />
    </>
  ),
  vehicles: [
    {
      id: "tram",
      ...TRAM,
      from: "n",
      to: "s",
      stays: true,
      go: 0,
      mark: "stop",
      label: { ka: "ყველა", en: "Everyone", ru: "Все" },
      caption: {
        ka: "აწეული ხელი ნიშნავს „ყურადღება, სდექ“, ამიტომ მწვანე შუქზეც ყველა უნდა გაჩერდეს.",
        en: "An arm held up means “attention, stop”, so everyone has to stop, at the green light too.",
        ru: "Поднятая рука означает «Внимание, стоп», поэтому все должны остановиться, даже на зелёный.",
      },
    },
    { id: "truck", ...truck({ cab: "#d6343a" }), from: "e", to: "w", stays: true, go: 0 },
    { id: "car", ...GREY_CAR, from: "s", to: "n", stays: true, go: 0 },
  ],
});
