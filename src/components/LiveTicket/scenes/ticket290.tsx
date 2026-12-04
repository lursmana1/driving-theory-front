import { MotorVehiclesSign } from "../roadside";
import { roadway } from "../roadway";
import { BUS, WHITE_CAR, YELLOW_CAR } from "../vehicles";

/**
 * Ticket 290, copied from its photo: the bus has its left indicator on and has started to overtake both cars, so the
 * white car may not start to overtake the yellow one.
 */
export default roadway({
  lane: 66,
  oncoming: 1,
  ours: 1,
  centreY: 246,
  centre: "dashed",
  country: true,
  scale: 0.62,
  trees: [
    [50, 81, 32],
    [162, 81, 40],
    [293, 44, 35],
    [415, 48, 30],
    [532, 64, 31],
    [639, 46, 35],
    [758, 75, 37],
    [875, 51, 33],
    [230, 458, 36],
    [356, 474, 40],
    [469, 478, 33],
    [598, 478, 38],
    [707, 480, 38],
    [818, 448, 30],
    [933, 485, 36],
  ],
  objects: (
    <>
      <MotorVehiclesSign x={100} y={430} />
    </>
  ),
  vehicles: [
    {
      id: "bus",
      ...BUS,
      x: 80,
      y: 279,
      cruise: 130,
      speed: 190,
      shifts: [[85, 375, 213], [685, 975, 279]],
      blinker: "left",
      go: 0,
      still: 1,
      mark: "go",
      label: { ka: "ავტობუსი", en: "Bus", ru: "Автобус" },
      caption: {
        ka: "ავტობუსს ჩართული აქვს მარცხნივ მოხვევის მაჩვენებელი და დაწყებული აქვს გასწრება.",
        en: "The bus has its left indicator on and has already started to overtake.",
        ru: "У автобуса включён левый поворотник, и он уже начал обгон.",
      },
    },
    {
      id: "white",
      ...WHITE_CAR,
      x: 345,
      y: 279,
      follows: "yellow",
      numberRight: true,
      forbidden: [[350, 586, 213], [660, 896, 279]],
      go: 2.1,
      still: 2.3,
      mark: "stop",
      label: { ka: "თეთრი", en: "White", ru: "Белый" },
      caption: {
        ka: "უკან მომავალი ავტობუსი უკვე უსწრებს, ამიტომ თეთრს გასწრება ეკრძალება.",
        en: "The bus behind is already overtaking, so the white car may not start.",
        ru: "Автобус сзади уже обгоняет, поэтому белому начинать обгон запрещено.",
      },
    },
    {
      id: "yellow",
      ...YELLOW_CAR,
      x: 480,
      y: 279,
      traffic: true,
      cruise: 46,
      speed: 190,
      go: 4.1,
    },
  ],
});
