import { ART } from "../art";
import { roadway } from "../roadway";
import { BLACK_CAR, MOPED } from "../vehicles";
import { DividedRoadTop, MotorwaySign, SlipRoad } from "../yards";

/**
 * Ticket 453, copied from its photo: the motorcycle is on the motorway, the car comes up the slip road on the right
 * into the acceleration lane.
 */
export default roadway({
  lane: 82,
  oncoming: 0,
  ours: 3,
  centreY: 120,
  country: true,
  scale: 0.8,
  trees: [
    [420, 470, 30],
    [540, 505, 36],
    [650, 460, 32],
    [770, 500, 36],
    [880, 455, 30],
    [965, 505, 34],
  ],
  surface: <SlipRoad y={284} lane={82} drop={110} wedge={ART.grass} />,
  markings: (
    <>
      <path d="M0 128H1006M0 284H380M346 360H1006" />
      <path d="M6 202H1006M390 284H1006" strokeDasharray="30 22" />
    </>
  ),
  objects: (
    <>
      <DividedRoadTop y={120} />
      <MotorwaySign x={60} y={335} />
    </>
  ),
  vehicles: [
    {
      id: "moto",
      ...MOPED,
      x: 190,
      y: 243,
      cruise: 180,
      speed: 225,
      go: 0,
      label: { ka: "მოტოციკლი", en: "Motorcycle", ru: "Мотоцикл" },
      caption: {
        ka: "მოტოციკლი უკვე ავტომაგისტრალზეა, ამიტომ უპირატესობა მას აქვს.",
        en: "The motorcycle is already on the motorway, so it has priority.",
        ru: "Мотоцикл уже на автомагистрали, поэтому преимущество у него.",
      },
    },
    {
      id: "car",
      ...BLACK_CAR,
      x: 66,
      y: 435,
      cruise: 80,
      shifts: [
        [70, 340, 325],
        [540, 810, 243],
      ],
      speed: 200,
      blinker: "left",
      go: 2.2,
      label: { ka: "მსუბუქი", en: "Car", ru: "Легковой" },
      caption: {
        ka: "მსუბუქი გაქანების ზოლით სარგებლობს და მაგისტრალზე მოძრავს უთმობს.",
        en: "The car uses the acceleration lane and gives way to traffic on the motorway.",
        ru: "Легковой едет по полосе разгона и уступает тем, кто уже на магистрали.",
      },
    },
  ],
});
