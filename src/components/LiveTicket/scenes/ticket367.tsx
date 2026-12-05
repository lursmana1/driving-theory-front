import { Letter, PaintedArrow, sideways, SlipRoad, ways } from "../placesH";
import { RED_CAR } from "../vehicles";

/**
 * Ticket 367, copied from its photo: two lanes, and to the right of them a lane for slowing down begins. A changes lanes only where
 * that lane ends, B as soon as it begins.
 */
export default ways({
  car: RED_CAR,
  at: [150, 238],
  scale: 0.64,
  renderWorld: () => (
    <SlipRoad
      outer={[[-60, 274], 0, [310, ...sideways(72, 200), 310, [384, 40], 400]]}
      lines="M740 274H1006M740 274H760A456 456 0 0 1 1028 361"
      dashed={[300, 740]}
      trees={[[60, 370, 26], [160, 420, 32], [270, 400, 28], [300, 490, 34], [410, 450, 30], [500, 500, 30], [690, 500, 34], [790, 470, 30]]}
    >
      <PaintedArrow x={330} y={166} way="ahead" />
      <PaintedArrow x={330} y={238} way="aheadRight" />
      <PaintedArrow x={700} y={166} way="ahead" />
      <PaintedArrow x={520} y={310} way="right" />
      <Letter x={600} y={170} name="A" />
      <Letter x={600} y={420} name="B" />
    </SlipRoad>
  ),
  ways: [
    {
      id: "a",
      moves: [400, ...sideways(72, 260), [370, 28]],
      forbidden: true,
      label: { ka: "ბოლო მომენტში (A)", en: "At the last moment (A)", ru: "В последний момент (A)" },
      caption: {
        ka: "A: დამუხრუჭების ზოლში ბოლოს გადასვლა არ შეიძლება: ეს დროულად უნდა გააკეთო.",
        en: "A: you may not enter the deceleration lane at its end: do it in good time.",
        ru: "A: нельзя перестраиваться на полосу торможения в её конце: сделай это вовремя.",
      },
    },
    {
      id: "b",
      moves: [20, ...sideways(72, 300), 290, [420, 40]],
      speeds: [[0, 170], [500, 95]],
      numberRight: true,
      blinker: "right",
      label: { ka: "დროულად (B)", en: "In good time (B)", ru: "Вовремя (B)" },
      caption: {
        ka: "B: ჯერ დამუხრუჭების ზოლში გადადი და სიჩქარე მხოლოდ მერე შეამცირე.",
        en: "B: first move into the deceleration lane, and only then slow down.",
        ru: "B: сначала перестройся на полосу торможения и только потом снижай скорость.",
      },
    },
  ],
});
