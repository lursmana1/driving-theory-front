import { MotorwaySign } from "../placesC";
import { Letter, sideways, SlipRoad, ways } from "../placesH";
import { BLUE_CAR } from "../vehicles";

/**
 * Ticket 451, copied from its photo: a motorway exit that turns off to the right after a short extra lane. A turns in from our lane,
 * behind the end of the dashed line; B moves over as soon as it begins.
 */
export default ways({
  car: BLUE_CAR,
  at: [130, 238],
  scale: 0.64,
  renderWorld: () => (
    <SlipRoad
      outer={[[-60, 274], 0, [360, ...sideways(72, 170), 150, [164, 50], 400]]}
      lines="M731 274H1006M731 274L970 559"
      dashed={[312, 731]}
      island="M790 302H1016V560H1006Z"
      hedge
      trees={[[220, 380, 30], [260, 450, 34], [350, 400, 26], [380, 480, 36], [480, 430, 30], [500, 510, 34], [600, 480, 32], [170, 500, 34]]}
    >
      <MotorwaySign x={100} y={390} />
      <Letter x={900} y={345} name="A" />
      <Letter x={610} y={412} name="B" />
    </SlipRoad>
  ),
  ways: [
    {
      id: "a",
      moves: [453, [150, 50], 190],
      forbidden: true,
      label: { ka: "ბოლო მომენტში (A)", en: "At the last moment (A)", ru: "В последний момент (A)" },
      caption: {
        ka: "A: ბოლო მომენტში ნუ შეუხვევ: შენელების ზოლში რაც შეიძლება სწრაფად შედი.",
        en: "A: don't turn off at the last moment: enter the deceleration lane as soon as you can.",
        ru: "A: не сворачивай в последний момент: как можно скорее займи полосу торможения.",
      },
    },
    {
      id: "b",
      moves: [110, ...sideways(72, 290), 90, [200, 50]],
      speeds: [[0, 170], [430, 100]],
      numberRight: true,
      blinker: "right",
      label: { ka: "შენელების ზოლით (B)", en: "Deceleration lane (B)", ru: "По полосе торможения (B)" },
      caption: {
        ka: "B: შენელების ზოლში მისი დაწყებისთანავე გადადი და ავტომაგისტრალი ისე დატოვე.",
        en: "B: move into the deceleration lane as soon as it begins and leave the motorway that way.",
        ru: "B: займи полосу торможения в самом её начале и так покинь автомагистраль.",
      },
    },
  ],
});
