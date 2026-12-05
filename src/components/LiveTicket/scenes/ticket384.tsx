import { crossroad } from "../crossroad";
import { BLUE_CAR } from "../vehicles";

/**
 * Ticket 384, copied from its photo: we stand in the right of two lanes, with a solid line on our left. The same car shows the directions.
 */
export default crossroad({
  lanes: [62, 80],
  scale: 0.72,
  centreY: 230,
  arms: {
    n: { in: 2, out: 2, centre: "dashed", crosswalk: true },
    e: { centre: "solid" },
    s: { in: 2, out: 2, centre: "solid", dividers: "solidIn", crosswalk: true, stop: "line" },
    w: { centre: "solid" },
  },
  buildings: [[740, 380, 266, 170]],
  trees: [
    [60, 70, 32],
    [180, 60, 28],
    [300, 80, 30],
    [700, 70, 28],
    [830, 60, 30],
    [690, 470, 24],
    [90, 450, 34],
    [240, 480, 28],
  ],
  vehicles: [
    {
      id: "straight",
      ...BLUE_CAR,
      copyOf: "straight",
      from: "s",
      to: "n",
      lane: 2,
      toLane: 2,
      numberRight: true,
      go: 1.8,
      mark: "go",
      label: { ka: "პირდაპირ", en: "Straight on", ru: "Прямо" },
      caption: {
        ka: "მარჯვენა ზოლში ხარ: აქედან პირდაპირ წასვლა შეგიძლია.",
        en: "You are in the right lane: from here you may go straight on.",
        ru: "Ты в правой полосе: отсюда можно ехать прямо.",
      },
    },
    {
      id: "right",
      ...BLUE_CAR,
      copyOf: "straight",
      from: "s",
      to: "e",
      lane: 2,
      numberRight: true,
      go: 4.8,
      mark: "go",
      label: { ka: "მარჯვნივ", en: "Right", ru: "Направо" },
      caption: {
        ka: "მარჯვნივაც სწორედ მარჯვენა ზოლიდან, სავალი ნაწილის კიდესთან ახლოს უხვევენ.",
        en: "A right turn is also made from the right lane, close to the edge of the road.",
        ru: "Направо тоже поворачивают из правой полосы, ближе к краю проезжей части.",
      },
    },
    {
      id: "left",
      ...BLUE_CAR,
      copyOf: "straight",
      from: "s",
      to: "w",
      lane: 2,
      numberRight: true,
      stays: true,
      go: 8.2,
      mark: "stop",
      label: { ka: "მარცხნივ, მობრუნება", en: "Left, U-turn", ru: "Налево, разворот" },
      caption: {
        ka: "ამისთვის მარცხენა ზოლია საჭირო, იქ გადასვლას კი უწყვეტი ხაზი გიკრძალავს.",
        en: "For these you need the left lane, and the solid line keeps you out of it.",
        ru: "Для этого нужна левая полоса, а перестроиться в неё не даёт сплошная линия.",
      },
    },
    { id: "back", ...BLUE_CAR, copyOf: "straight", from: "s", to: "s", lane: 2, numberRight: true, stays: true, go: 8.2 },
  ],
});
