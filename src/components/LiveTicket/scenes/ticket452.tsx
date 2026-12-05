import { drive, pathData } from "../motion";
import { MotorwaySign } from "../placesC";
import { Letter, PaintedArrow, sideways, SlipRoad, ways } from "../placesH";
import { GREY_CAR } from "../vehicles";

const INNER = pathData(drive([-64.4, 322.2], -7, [362.3, [536, 7]]));

/**
 * Ticket 452, copied from its photo: the road joins a motorway with two lanes; its lane goes on beside them up to the next exit.
 * A crosses over right behind the painted tip, B later, from the extra lane.
 */
export default ways({
  car: GREY_CAR,
  at: [170, 329.6],
  heading: -7,
  scale: 0.64,
  renderWorld: () => (
    <SlipRoad
      outer={[[-55.6, 393.6], -7, [362.3, [464, 7], 600, [300, 24], 200]]}
      lines={`M0 274H361${INNER}M940 274H1006M940 274Q980 276 1010 294`}
      dashed={[372, 940]}
      trees={[[60, 470, 30], [170, 440, 32], [230, 500, 30], [440, 440, 30], [520, 490, 34], [690, 440, 32], [770, 500, 34], [870, 450, 30], [960, 500, 34]]}
    >
      <MotorwaySign x={340} y={428} />
      <PaintedArrow x={90} y={166} way="ahead" />
      <PaintedArrow x={90} y={238} way="aheadRight" />
      <PaintedArrow x={650} y={166} way="ahead" />
      <PaintedArrow x={650} y={238} way="aheadRight" />
      <Letter x={430} y={170} name="A" />
      <Letter x={600} y={412} name="B" />
    </SlipRoad>
  ),
  ways: [
    {
      id: "a",
      moves: [100, [240, -16], 110, [240, 23], 60],
      forbidden: true,
      label: { ka: "მაშინვე (A)", en: "At once (A)", ru: "Сразу (A)" },
      caption: {
        ka: "A: ავტომაგისტრალზე მაშინვე გადასვლა არ შეიძლება: აჩქარების ზოლით უნდა ისარგებლო.",
        en: "A: you may not move onto the motorway at once: you have to use the acceleration lane.",
        ru: "A: сразу выезжать на автомагистраль нельзя: нужно воспользоваться полосой разгона.",
      },
    },
    {
      id: "b",
      moves: [130.6, [500, 7], 230, ...sideways(-72, 280)],
      speeds: [[0, 125], [260, 210]],
      numberRight: true,
      blinker: "left",
      label: { ka: "აჩქარების ზოლით (B)", en: "Acceleration lane (B)", ru: "По полосе разгона (B)" },
      caption: {
        ka: "B: აჩქარების ზოლით იმოძრავე და ავტომაგისტრალზე მოძრავებს გზა დაუთმე.",
        en: "B: use the acceleration lane and give way to the traffic on the motorway.",
        ru: "B: двигайся по полосе разгона и уступи дорогу тем, кто едет по автомагистрали.",
      },
    },
  ],
});
