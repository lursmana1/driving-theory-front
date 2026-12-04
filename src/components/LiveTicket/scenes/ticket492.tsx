import { BrokenCar, Guardrail, SteepAscentSign, WarningTriangle } from "../roadside";
import { roadway } from "../roadway";
import { BLACK_CAR, WHITE_CAR } from "../vehicles";

/**
 * Ticket 492, copied from its photo: a steep country road that climbs away from us (to the right here). The red car has
 * broken down across our lane; the white car goes round it uphill, the black one comes downhill.
 */
export default roadway({
  lane: 88,
  oncoming: 1,
  ours: 1,
  centreY: 271,
  centre: "dashed",
  country: true,
  scale: 0.75,
  trees: [
    [60, 70, 40],
    [165, 45, 34],
    [270, 85, 38],
    [385, 50, 40],
    [620, 70, 34],
    [790, 45, 38],
    [930, 85, 34],
    [480, 480, 34],
    [590, 450, 38],
    [700, 495, 34],
    [815, 455, 40],
    [930, 490, 36],
  ],
  objects: (
    <>
      <Guardrail x={-10} y={144} width={420} />
      <Guardrail x={-10} y={398} width={420} />
      <g transform="translate(520 328) rotate(-35) scale(0.75)">
        <BrokenCar />
      </g>
      <WarningTriangle x={345} y={322} />
      <SteepAscentSign x={300} y={470} />
    </>
  ),
  vehicles: [
    {
      id: "white",
      ...WHITE_CAR,
      x: 110,
      y: 315,
      shifts: [
        [115, 345, 248],
        [585, 815, 315],
      ],
      speed: 175,
      blinker: "left",
      go: 0,
      label: { ka: "თეთრი", en: "White", ru: "Белый" },
      caption: {
        ka: "წითელი გზას ავიწროებს. ციცაბო აღმართზე მიმავალ თეთრს უპირატესობა აქვს.",
        en: "The red car narrows the road. The white one is going uphill, so it has priority.",
        ru: "Красный сузил дорогу. Белый едет на крутой подъём, и преимущество у него.",
      },
    },
    {
      id: "black",
      ...BLACK_CAR,
      x: 930,
      y: 227,
      oncoming: true,
      go: 5.2,
      label: { ka: "შავი", en: "Black", ru: "Чёрный" },
      caption: {
        ka: "შავი დაღმართზე მოდის, ამიტომ გაჩერდა და აღმართზე მიმავალი გაატარა.",
        en: "The black car is coming downhill, so it stopped and let the uphill car pass.",
        ru: "Чёрный едет на спуск, поэтому остановился и пропустил того, кто едет вверх.",
      },
    },
  ],
});
