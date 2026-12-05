import { crossroad } from "../crossroad";
import { BROWN_CAR } from "../placesF";
import { EqualRoadsSign } from "../roadside";

/**
 * Ticket 27, copied from its photo: we stand in the left of two lanes, between two solid lines; the sign warns of a crossing of equal roads.
 * The same car shows the directions.
 */
export default crossroad({
  lanes: [64, 80],
  scale: 0.74,
  centreY: 230,
  arms: {
    n: { in: 2, out: 2, centre: "dashed", crosswalk: true },
    e: { centre: "solid", crosswalk: true },
    s: { in: 2, out: 2, centre: "solid", dividers: "solidIn", crosswalk: true },
    w: { centre: "solid", crosswalk: true },
  },
  grass: [
    [0, 0, 340, 110],
    [666, 0, 340, 110],
  ],
  trees: [
    [60, 70, 32],
    [170, 50, 28],
    [280, 80, 30],
    [730, 70, 30],
    [840, 50, 28],
    [950, 80, 32],
    [90, 450, 34],
    [240, 480, 28],
    [900, 450, 34],
  ],
  surface: (
    <g transform="translate(740 410) scale(0.8)">
      <EqualRoadsSign x={0} y={0} />
    </g>
  ),
  vehicles: [
    {
      id: "right",
      ...BROWN_CAR,
      copyOf: "right",
      from: "s",
      to: "e",
      numberRight: true,
      stays: true,
      go: 1.8,
      mark: "stop",
      label: { ka: "მარჯვნივ (A)", en: "Right (A)", ru: "Направо (A)" },
      caption: {
        ka: "A: მარჯვნივ მარჯვენა ზოლიდან უხვევენ, იქ გადასვლას კი უწყვეტი ხაზი გიკრძალავს.",
        en: "A: a right turn is made from the right lane, and the solid line keeps you out of it.",
        ru: "A: направо поворачивают из правой полосы, а перестроиться в неё не даёт сплошная линия.",
      },
    },
    {
      id: "straight",
      ...BROWN_CAR,
      copyOf: "right",
      from: "s",
      to: "n",
      go: 5.8,
      mark: "go",
      label: { ka: "პირდაპირ (B)", en: "Straight on (B)", ru: "Прямо (B)" },
      caption: {
        ka: "B: მარცხენა ზოლიდან პირდაპირ წასვლა შეგიძლია.",
        en: "B: from the left lane you may go straight on.",
        ru: "B: из левой полосы можно ехать прямо.",
      },
    },
    {
      id: "left",
      ...BROWN_CAR,
      copyOf: "right",
      from: "s",
      to: "w",
      go: 8.8,
      mark: "go",
      label: { ka: "მარცხნივ (C)", en: "Left (C)", ru: "Налево (C)" },
      caption: {
        ka: "C: მარცხნივ მოსახვევად სწორ ზოლში დგახარ, გზის ღერძთან ახლოს.",
        en: "C: you are in the right place for a left turn, next to the centre line.",
        ru: "C: для поворота налево ты стоишь правильно, у осевой линии.",
      },
    },
  ],
});
