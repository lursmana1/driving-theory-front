import { pathData, drive } from "../motion";
import { MotorwaySign } from "../placesC";
import { Letter, sideways, SlipRoad, ways } from "../placesH";
import { BLUE_CAR } from "../vehicles";

const INNER = pathData(drive([-68.7, 372], -14, [363.8, [336, 14]]));

/**
 * Ticket 368, copied from its photo: the road joins a motorway with two lanes and goes on beside it as an acceleration lane. A crosses
 * over right behind the painted tip, B uses the whole lane.
 */
export default ways({
  car: BLUE_CAR,
  at: [150, 354.9],
  heading: -14,
  scale: 0.64,
  renderWorld: () => (
    <SlipRoad
      outer={[[-51.3, 441.9], -14, [363.8, [264, 14], 393, ...sideways(-72, 200), 300]]}
      lines={`M0 274H367${INNER}`}
      dashed={[380, 900]}
      island="M-10 288H170L-10 338Z"
      noRail
      hedge
      trees={[[170, 490, 34], [270, 450, 30], [370, 420, 28], [400, 500, 36], [500, 450, 32], [660, 440, 34], [730, 500, 34], [830, 430, 32], [930, 390, 30], [940, 490, 36]]}
    >
      <g transform="translate(46 310) scale(0.7)">
        <MotorwaySign x={0} y={0} />
      </g>
      <Letter x={410} y={170} name="A" />
      <Letter x={580} y={400} name="B" />
    </SlipRoad>
  ),
  ways: [
    {
      id: "a",
      moves: [125, [220, -14], 89.2, [220, 28], 90],
      forbidden: true,
      label: { ka: "პირდაპირ გზაზე (A)", en: "Straight onto the road (A)", ru: "Сразу на дорогу (A)" },
      caption: {
        ka: "A: გზაზე მაშინვე გადასვლა არ შეიძლება, რადგან აქ გაქანების ზოლია.",
        en: "A: you may not move onto the road at once, because there is an acceleration lane.",
        ru: "A: сразу выезжать на дорогу нельзя, потому что здесь есть полоса разгона.",
      },
    },
    {
      id: "b",
      moves: [147.5, [300, 14], 200, ...sideways(-72, 280)],
      speeds: [[0, 125], [260, 210]],
      numberRight: true,
      blinker: "left",
      label: { ka: "გაქანების ზოლით (B)", en: "Acceleration lane (B)", ru: "По полосе разгона (B)" },
      caption: {
        ka: "B: იმოძრავე გაქანების ზოლით და მეზობელ ზოლში მოძრავებს გზა დაუთმე.",
        en: "B: use the acceleration lane and give way to the traffic in the next lane.",
        ru: "B: двигайся по полосе разгона и уступи дорогу тем, кто едет по соседней полосе.",
      },
    },
  ],
});
