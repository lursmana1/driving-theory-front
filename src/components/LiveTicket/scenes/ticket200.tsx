import { crossroad } from "../crossroad";
import { Officer, OfficerCloseUp } from "../people";
import { BUS, GREY_CAR } from "../vehicles";

/**
 * Ticket 200, copied from its photo: the officer holds one arm up, so everyone has to stop.
 */
export default crossroad({
  lanes: [58, 78],
  scale: 0.7,
  arms: {
    n: { in: 2, out: 2, crosswalk: true },
    e: { crosswalk: true },
    s: { in: 3, out: 3, centre: "solid", crosswalk: true, stop: "line" },
    w: {},
  },
  buildings: [[700, 0, 306, 90]],
  trees: [
    [300, 50, 26],
    [740, 130, 20],
    [860, 130, 20],
    [780, 440, 30],
    [900, 440, 30],
  ],
  surface: (
    <>
      <Officer x={455} y={262} facing="s" arms="up" />
      <OfficerCloseUp x={150} y={100} />
    </>
  ),
  vehicles: [
    {
      id: "bus",
      ...BUS,
      from: "e",
      to: "n",
      stays: true,
      go: 0,
      mark: "stop",
      label: { ka: "ავტობუსი, მსუბუქი", en: "Bus, car", ru: "Автобус, легковой" },
      caption: {
        ka: "აწეული ხელი ნიშნავს „ყურადღება, სდექ“, ამიტომ ორივე უნდა გაჩერდეს.",
        en: "An arm held up means “attention, stop”, so both have to stop.",
        ru: "Поднятая рука означает «Внимание, стоп», поэтому оба должны остановиться.",
      },
    },
    {
      id: "car",
      ...GREY_CAR,
      from: "s",
      to: "n",
      lane: 2,
      toLane: 2,
      numberRight: true,
      stays: true,
      go: 0,
    },
  ],
});
