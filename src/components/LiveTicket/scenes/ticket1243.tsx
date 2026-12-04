import { crossroad } from "../crossroad";
import { ExceptDisabledPlate, StraightOnlySign } from "../placesD";
import { Person } from "../roadside";
import { WHITE_CAR } from "../vehicles";

/** Ticket 1243, copied from its photo: the sign allows only straight on; the plate leaves out cars with the badge, which ours hasn't got. */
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
      <Person x={678} y={132} shirt="#2b2f36" />
      <Person x={760} y={318} shirt="#e3e8ed" />
    </>
  ),
  vehicles: [
    {
      id: "straight",
      ...WHITE_CAR,
      copyOf: "straight",
      from: "s",
      to: "n",
      lane: 2,
      toLane: 2,
      go: 1.8,
      mark: "go",
      label: { ka: "პირდაპირ", en: "Straight on", ru: "Прямо" },
      caption: {
        ka: "ნიშანი „მოძრაობა პირდაპირ“ მხოლოდ ისრის მიმართულებით წასვლის უფლებას გაძლევს.",
        en: "The sign “straight on only” lets you go only where its arrow points.",
        ru: "Знак «Движение прямо» разрешает ехать только туда, куда указывает стрелка.",
      },
    },
    {
      id: "right",
      ...WHITE_CAR,
      copyOf: "straight",
      from: "s",
      to: "e",
      lane: 2,
      stays: true,
      go: 4.6,
      mark: "stop",
      label: { ka: "მარჯვნივ", en: "Right", ru: "Направо" },
      caption: {
        ka: "გამონაკლისი მხოლოდ შშმ პირის საცნობი ნიშნით მოქმედებს, თეთრს კი ის არ აქვს.",
        en: "The plate leaves out only cars with a disability badge, and the white car has none.",
        ru: "Табличка делает исключение только для знака «Инвалид», а у белого его нет.",
      },
    },
  ],
});
