import { Guardrail, MotorVehiclesSign } from "../roadside";
import { RestPlaceSign, WhiteTownEndSign, withActors } from "../placesD";
import { roadway } from "../roadway";
import { truck, WHITE_CAR, YELLOW_CAR } from "../vehicles";

/**
 * Ticket 1192, copied from its photo: three lanes, the middle one is for both directions, only to overtake, pass an obstacle, turn left or turn
 * round. The white car stands beside the road for a long rest; the place for that is 800 m further on.
 */
const scene = roadway({
  lane: 74,
  oncoming: 1,
  ours: 2,
  centreY: 174,
  centre: "dashed",
  country: true,
  scale: 0.68,
  trees: [
    [50, 25, 32],
    [170, 12, 34],
    [290, 28, 30],
    [420, 14, 34],
    [550, 26, 32],
    [680, 12, 34],
    [810, 28, 30],
    [940, 14, 34],
    [480, 505, 30],
    [700, 500, 32],
    [940, 480, 34],
  ],
  surface: <path d="M600 320H900L860 378H640Z" fill="#a89c80" />,
  objects: (
    <>
      <Guardrail x={0} y={60} width={1010} />
      <Guardrail x={0} y={366} width={600} />
      <WhiteTownEndSign x={110} y={445} />
      <MotorVehiclesSign x={250} y={445} />
      <RestPlaceSign x={590} y={450} />
    </>
  ),
  vehicles: [
    {
      id: "truck",
      ...truck({ cab: "#c8323a", bed: "#5a3034", inside: "#6b3a3f", box: true }),
      x: 820,
      y: 137,
      oncoming: true,
      numberRight: true,
      go: 0,
      mark: "go",
      label: { ka: "სატვირთო", en: "Truck", ru: "Грузовик" },
      caption: {
        ka: "სატვირთო თავის განაპირა ზოლში მოძრაობს და წესებს არ არღვევს.",
        en: "The truck keeps to its own outer lane and breaks no rule.",
        ru: "Грузовик едет по своей крайней полосе и правил не нарушает.",
      },
    },
    {
      id: "yellow",
      ...YELLOW_CAR,
      x: 130,
      y: 211,
      cruise: 50,
      shifts: [[320, 585, 285]],
      forbidden: [],
      blinker: "right",
      numberRight: true,
      go: 2.8,
      still: 3,
      mark: "stop",
      label: { ka: "ყვითელი", en: "Yellow", ru: "Жёлтый" },
      caption: {
        ka: "შუა ზოლი მხოლოდ გასწრების, შემოვლის, მარცხნივ მოხვევისა და მობრუნებისთვისაა.",
        en: "The middle lane is only to overtake, pass an obstacle, turn left or turn round.",
        ru: "Средняя полоса только для обгона, объезда, поворота налево и разворота.",
      },
    },
    {
      id: "white",
      ...WHITE_CAR,
      x: 750,
      y: 350,
      parked: true,
      stays: true,
      numberRight: true,
      go: 6.6,
      mark: "stop",
      label: { ka: "თეთრი", en: "White", ru: "Белый" },
      caption: {
        ka: "ხანგრძლივი დასვენებისთვის გზის პირას დგომა აკრძალულია: ამისთვის სადგომია.",
        en: "You may not stand at the edge of the road for a long rest: there are rest places.",
        ru: "Стоять у края дороги для долгого отдыха нельзя: для этого есть стоянки.",
      },
    },
  ],
});

/** The white car doesn't go anywhere, so it has no route. */
export default withActors(scene, { white: { path: [{ type: "line", from: [750, 350], to: [751, 350] }] } });
