import { crossroad } from "../crossroad";
import { Paving, StraightOnlySign } from "../placesD";
import { WHITE_CAR, YELLOW_CAR } from "../vehicles";

/**
 * Ticket 1154, copied from its photo: the sign "only straight on" stands where the stretch begins, so it counts up to the next crossroad. It
 * doesn't forbid turning right into a yard, but nobody may turn left.
 */
export default crossroad({
  lanes: [62, 54],
  scale: 0.76,
  arms: {
    n: { in: 2, out: 2, centre: "solid", dividers: "none" },
    e: {},
    s: { in: 2, out: 2, centre: "solid", dividers: "none" },
    w: {},
  },
  buildings: [
    [740, 0, 266, 205],
    [740, 337, 266, 205],
  ],
  grass: [
    [0, 0, 300, 180],
    [0, 362, 300, 180],
  ],
  trees: [
    [60, 70, 36],
    [160, 110, 32],
    [255, 60, 34],
    [70, 450, 36],
    [175, 420, 32],
    [260, 490, 34],
    [690, 60, 24],
    [690, 150, 24],
    [690, 500, 24],
  ],
  surface: (
    <>
      <Paving x={-10} y={221} width={350} height={100} />
      <Paving x={666} y={221} width={350} height={100} />
      <StraightOnlySign x={686} y={420} />
    </>
  ),
  vehicles: [
    {
      id: "white",
      ...WHITE_CAR,
      from: "s",
      to: "e",
      lane: 2,
      ahead: -30,
      numberRight: true,
      go: 0,
      mark: "go",
      label: { ka: "თეთრი", en: "White", ru: "Белый" },
      caption: {
        ka: "ნიშანი „მოძრაობა პირდაპირ“ მარჯვნივ, ეზოში შესვლას არ კრძალავს.",
        en: "The sign “straight on only” doesn't forbid turning right into a yard.",
        ru: "Знак «Движение прямо» не запрещает поворот направо во двор.",
      },
    },
    {
      id: "yellow",
      ...YELLOW_CAR,
      from: "s",
      to: "w",
      stays: true,
      go: 3,
      mark: "stop",
      label: { ka: "ყვითელი", en: "Yellow", ru: "Жёлтый" },
      caption: {
        ka: "მარცხნივ მოხვევას კი ეს ნიშანი კრძალავს, ეზოში შესასვლელადაც.",
        en: "But it does forbid turning left, even into a yard.",
        ru: "А поворот налево этот знак запрещает, даже во двор.",
      },
    },
  ],
});
