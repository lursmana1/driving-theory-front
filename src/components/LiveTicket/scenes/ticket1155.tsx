import { OnlySign } from "../art";
import { crossroad } from "../crossroad";
import { BROWN_CAR, Cobbles } from "../placesF";

/**
 * Ticket 1155, copied from its photo: a wide cobbled road, and the sign "straight on only" at its beginning, already behind us. It counts
 * up to the junction (the blue part of the road), not on it. The same car shows the directions.
 */
export default crossroad({
  lanes: [72, 64],
  scale: 0.74,
  centreY: 170,
  arms: {
    n: {},
    e: {},
    s: { in: 2, out: 2, centre: "solid", dividers: "none" },
    w: {},
  },
  buildings: [
    [0, 0, 300, 70],
    [706, 0, 300, 70],
  ],
  trees: [
    [350, 60, 22],
    [656, 60, 22],
    [690, 268, 15],
    [722, 268, 15],
    [754, 268, 15],
    [786, 268, 15],
    [818, 268, 15],
    [880, 380, 40],
    [60, 320, 34],
    [170, 400, 40],
    [60, 480, 36],
    [270, 310, 24],
  ],
  surface: (
    <>
      <Cobbles x={363} y={272} width={280} height={280} rows={[431, 575]} />
      <rect x={506} y={234} width={137} height={226} fill="#3d8bff" opacity={0.3} />
      <path d="M506 234H643" stroke="#8fbcff" strokeWidth={5} strokeDasharray="12 8" />
      <g transform="translate(706 460) scale(1.6)">
        <OnlySign x={0} y={0} way="up" />
      </g>
    </>
  ),
  vehicles: [
    {
      id: "straight",
      ...BROWN_CAR,
      copyOf: "straight",
      from: "s",
      to: "n",
      go: 2.4,
      mark: "go",
      label: { ka: "პირდაპირ", en: "Straight on", ru: "Прямо" },
      caption: {
        ka: "ნიშანი გზის მონაკვეთის დასაწყისშია: ის მხოლოდ უახლოეს გზაჯვარედინამდე მოქმედებს.",
        en: "The sign stands where this stretch begins: it only counts up to the next junction.",
        ru: "Знак стоит в начале участка дороги: он действует только до ближайшего перекрёстка.",
      },
    },
    {
      id: "right",
      ...BROWN_CAR,
      copyOf: "straight",
      from: "s",
      to: "e",
      go: 5.8,
      mark: "go",
      label: { ka: "მარჯვნივ", en: "Right", ru: "Направо" },
      caption: {
        ka: "გზაჯვარედინზე ნიშანი აღარ გზღუდავს: მარჯვნივ მოხვევა შეგიძლია.",
        en: "At the junction the sign no longer binds you: you may turn right.",
        ru: "На перекрёстке знак тебя уже не ограничивает: можно повернуть направо.",
      },
    },
    {
      id: "left",
      ...BROWN_CAR,
      copyOf: "straight",
      from: "s",
      to: "w",
      go: 9,
      mark: "go",
      label: { ka: "მარცხნივ", en: "Left", ru: "Налево" },
      caption: {
        ka: "მარცხნივ მოხვევაც შეგიძლია.",
        en: "You may turn left too.",
        ru: "Налево тоже можно.",
      },
    },
    {
      id: "back",
      ...BROWN_CAR,
      copyOf: "straight",
      from: "s",
      to: "s",
      go: 12.4,
      mark: "go",
      label: { ka: "მობრუნება", en: "U-turn", ru: "Разворот" },
      caption: {
        ka: "მობრუნებაც შეგიძლია: აქ ყველა მიმართულება ნებადართულია.",
        en: "You may even make a U-turn: every direction is allowed here.",
        ru: "Можно и развернуться: здесь разрешены все направления.",
      },
    },
  ],
});
