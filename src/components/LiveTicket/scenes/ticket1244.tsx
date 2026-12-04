import { crossroad } from "../crossroad";
import { disabledCar, ExceptDisabledPlate, StraightOnlySign } from "../placesD";

/** Ticket 1244, copied from its photo: the sign allows only straight on, but the plate leaves out cars with the badge, and ours has it. */
export default crossroad({
  lanes: [66, 70],
  scale: 0.74,
  centreY: 226,
  arms: {
    n: { in: 2, out: 2, centre: "double" },
    e: { centre: "dashed", crosswalk: true },
    s: { in: 2, out: 2, centre: "double", crosswalk: true, sign: "main" },
    w: { centre: "dashed" },
  },
  buildings: [[740, 0, 266, 110]],
  trees: [
    [60, 60, 34],
    [180, 80, 34],
    [290, 50, 30],
    [60, 400, 34],
    [180, 440, 34],
    [290, 400, 30],
    [780, 400, 34],
    [890, 430, 34],
    [950, 510, 30],
  ],
  surface: (
    <>
      <StraightOnlySign x={669} y={434} />
      <ExceptDisabledPlate x={669} y={488} />
    </>
  ),
  vehicles: [
    {
      id: "right",
      ...disabledCar("#f2c41d", "#d9ad12"),
      from: "s",
      to: "e",
      lane: 2,
      go: 1.8,
      mark: "go",
      label: { ka: "ყვითელი", en: "Yellow", ru: "Жёлтый" },
      caption: {
        ka: "ყვითელს შშმ პირის საცნობი ნიშანი აქვს, დაფის მიხედვით კი ისარი მას არ ეხება.",
        en: "The yellow car has a disability badge, and by the plate the arrow doesn't count for it.",
        ru: "У жёлтого есть знак «Инвалид», а по табличке стрелка на него не действует.",
      },
    },
  ],
});
