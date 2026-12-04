import { ART } from "../art";
import { MAN_DARK, MAN_WHITE } from "../people";
import { roadway } from "../roadway";
import { RED_CAR } from "../vehicles";
import { Driveway, DividedRoadTop, ParkingBays } from "../yards";

/**
 * Ticket 2, copied from its photo, turned like ticket 361: traffic comes towards us there, so it goes to the right here
 * and the car park is at the bottom. The white car on the road isn't part of the question and is left out.
 */
export default roadway({
  lane: 84,
  oncoming: 0,
  ours: 2,
  centreY: 112,
  dash: "36 60",
  scale: 0.75,
  grass: [[740, 346, 266, 196]],
  trees: [
    [790, 400, 30],
    [880, 440, 34],
    [965, 390, 30],
    [810, 500, 30],
    [940, 510, 32],
  ],
  surface: (
    <>
      <path d="M-10 346H740V552H-10Z" fill={ART.road} stroke={ART.kerb} strokeWidth={7} />
      <Driveway x={410} y={280} width={180} depth={66} />
    </>
  ),
  objects: (
    <>
      <DividedRoadTop y={112} />
      <path d="M0 120H1006M0 272H1006" stroke={ART.marking} strokeWidth={4} />
      <ParkingBays x={30} y={454} count={5} />
    </>
  ),
  vehicles: [
    {
      id: "man",
      ...MAN_WHITE,
      onFoot: true,
      x: 615,
      y: 300,
      to: 370,
      numberRight: true,
      label: { ka: "ქვეითები", en: "Pedestrians", ru: "Пешеходы" },
      caption: {
        ka: "მიმდებარე ტერიტორიიდან გზაზე გამომავალი მძღოლი ქვეითებს უთმობს.",
        en: "A driver coming onto the road from an adjacent area gives way to pedestrians.",
        ru: "Выезжая на дорогу с прилегающей территории, водитель уступает пешеходам.",
      },
    },
    { id: "man2", ...MAN_DARK, onFoot: true, x: 385, y: 334, to: 630, numberRight: true },
    {
      id: "red",
      ...RED_CAR,
      x: 500,
      y: 426,
      heading: -90,
      moves: [128, [60, 90]],
      speed: 120,
      blinker: "right",
      go: 3.8,
      label: { ka: "წითელი", en: "Red", ru: "Красный" },
      caption: {
        ka: "წითელმა ქვეითები გაატარა და მხოლოდ ამის შემდეგ გადის გზაზე.",
        en: "The red car let the pedestrians pass and only then drives onto the road.",
        ru: "Красный пропустил пешеходов и только после этого выезжает на дорогу.",
      },
    },
  ],
});
