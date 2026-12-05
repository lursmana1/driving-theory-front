import { MotorwaySign } from "../placesC";
import { Letter, PaintedArrow, sideways, SlipRoad, ways } from "../placesH";
import { RED_CAR, YELLOW_CAR } from "../vehicles";

/**
 * Ticket 461, copied from its photo: the road of ticket 367, here a motorway. The red car tows the yellow one on a home-made rope;
 * A stays on the motorway, B leaves it.
 */
export default ways({
  car: RED_CAR,
  at: [300, 238],
  scale: 0.64,
  towed: { ...YELLOW_CAR, rope: 70 },
  renderWorld: () => (
    <SlipRoad
      outer={[[-60, 274], 0, [310, ...sideways(72, 200), 310, [384, 40], 400]]}
      lines="M740 274H1006M740 274H760A456 456 0 0 1 1028 361"
      dashed={[300, 740]}
      trees={[[50, 480, 30], [200, 400, 28], [270, 460, 32], [330, 400, 24], [410, 450, 30], [500, 500, 30], [690, 500, 34], [790, 470, 30]]}
    >
      <MotorwaySign x={110} y={390} />
      <PaintedArrow x={120} y={166} way="ahead" />
      <PaintedArrow x={410} y={166} way="ahead" />
      <PaintedArrow x={410} y={238} way="aheadRight" />
      <PaintedArrow x={540} y={310} way="right" />
      <Letter x={700} y={170} name="A" />
      <Letter x={640} y={420} name="B" />
    </SlipRoad>
  ),
  ways: [
    {
      id: "a",
      moves: [420],
      forbidden: true,
      label: { ka: "პირდაპირ (A)", en: "Straight on (A)", ru: "Прямо (A)" },
      caption: {
        ka: "A: თოკით ბუქსირებისას ავტომაგისტრალზე მოძრაობის გაგრძელება აკრძალულია.",
        en: "A: when towing with a rope, you may not go on along the motorway.",
        ru: "A: при буксировке на тросе ехать дальше по автомагистрали запрещено.",
      },
    },
    {
      id: "b",
      moves: [20, ...sideways(72, 290), 150, [420, 40]],
      speeds: [[0, 120]],
      numberRight: true,
      blinker: "right",
      label: { ka: "გასასვლელში (B)", en: "Off the motorway (B)", ru: "На съезд (B)" },
      caption: {
        ka: "B: თოკი თვითნაკეთი მოწყობილობაა: ავტომაგისტრალი უახლოეს გასასვლელზე დატოვე.",
        en: "B: a rope is a home-made device, so leave the motorway at the nearest exit.",
        ru: "B: трос считается самодельным устройством: покинь автомагистраль на ближайшем съезде.",
      },
    },
  ],
});
