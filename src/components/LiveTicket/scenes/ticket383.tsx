import { crossroad } from "../crossroad";
import { WHITE_CAR } from "../vehicles";

/**
 * Ticket 383, copied from its photo: we stand in the left of two lanes, between two solid lines. The same car shows the directions.
 */
export default crossroad({
  lanes: [64, 80],
  scale: 0.74,
  centreY: 230,
  arms: {
    n: { in: 2, out: 2, centre: "dashed", crosswalk: true },
    e: { centre: "solid" },
    s: { in: 2, out: 2, centre: "solid", dividers: "solidIn", crosswalk: true },
    w: { centre: "solid", crosswalk: true },
  },
  buildings: [[740, 0, 266, 90]],
  trees: [
    [60, 70, 32],
    [180, 60, 28],
    [300, 80, 30],
    [690, 60, 26],
    [90, 450, 34],
    [240, 480, 28],
    [740, 400, 34],
    [910, 450, 32],
  ],
  vehicles: [
    {
      id: "straight",
      ...WHITE_CAR,
      copyOf: "straight",
      from: "s",
      to: "n",
      go: 1.8,
      mark: "go",
      label: { ka: "პირდაპირ", en: "Straight on", ru: "Прямо" },
      caption: {
        ka: "მარცხენა ზოლში ხარ: აქედან პირდაპირ წასვლა შეგიძლია.",
        en: "You are in the left lane: from here you may go straight on.",
        ru: "Ты в левой полосе: отсюда можно ехать прямо.",
      },
    },
    {
      id: "left",
      ...WHITE_CAR,
      copyOf: "straight",
      from: "s",
      to: "w",
      go: 4.8,
      mark: "go",
      label: { ka: "მარცხნივ", en: "Left", ru: "Налево" },
      caption: {
        ka: "მარცხნივ სწორედ გზის ღერძთან ახლოს მდებარე ზოლიდან უხვევენ.",
        en: "A left turn is made from exactly this lane, next to the centre line.",
        ru: "Налево поворачивают как раз из этой полосы, у осевой линии.",
      },
    },
    {
      id: "back",
      ...WHITE_CAR,
      copyOf: "straight",
      from: "s",
      to: "s",
      go: 8.4,
      mark: "go",
      label: { ka: "მობრუნება", en: "U-turn", ru: "Разворот" },
      caption: {
        ka: "მობრუნებაც ამ ზოლიდან შეგიძლია: გზაჯვარედინზე მას არაფერი კრძალავს.",
        en: "You may also make a U-turn from this lane: nothing forbids it at this junction.",
        ru: "Из этой полосы можно и развернуться: на перекрёстке это ничто не запрещает.",
      },
    },
    {
      id: "right",
      ...WHITE_CAR,
      copyOf: "straight",
      from: "s",
      to: "e",
      numberRight: true,
      stays: true,
      go: 13.8,
      mark: "stop",
      label: { ka: "მარჯვნივ", en: "Right", ru: "Направо" },
      caption: {
        ka: "მარჯვნივ მარჯვენა ზოლიდან უხვევენ, იქ გადასვლას კი უწყვეტი ხაზი გიკრძალავს.",
        en: "A right turn is made from the right lane, and the solid line keeps you out of it.",
        ru: "Направо поворачивают из правой полосы, а перестроиться в неё не даёт сплошная линия.",
      },
    },
  ],
});
