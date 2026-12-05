import { Crosswalk, SideRoad } from "../crossings";
import { OneWaySign } from "../placesG";
import { MotorVehiclesSign } from "../roadside";
import { roadway } from "../roadway";
import { MOTORCYCLE, truck, WHITE_CAR } from "../vehicles";

/** Ticket 189, copied from its photo: a one-way road with three lanes; the lorry drives straight on in the left one. */
export default roadway({
  lane: 76,
  oncoming: 0,
  ours: 3,
  centreY: 146,
  scale: 0.68,
  trees: [
    [110, 60, 34],
    [420, 64, 34],
    [880, 60, 34],
    [260, 470, 34],
    [520, 480, 34],
    [820, 460, 36],
  ],
  surface: <SideRoad x={670} edge={146} width={72} up kerb />,
  objects: (
    <>
      <Crosswalk x={800} top={146} bottom={374} />
      <OneWaySign x={110} y={424} />
      <MotorVehiclesSign x={110} y={492} />
    </>
  ),
  vehicles: [
    {
      id: "car",
      ...WHITE_CAR,
      x: 410,
      y: 184,
      moves: [194, [66, -90]],
      speed: 125,
      blinker: "left",
      go: 1.8,
      mark: "go",
      label: { ka: "მსუბუქი", en: "Car", ru: "Легковой" },
      caption: {
        ka: "მსუბუქი მარცხნივ უხვევს, ამიტომ მარცხენა ზოლი სწორად დაიკავა.",
        en: "The car turns left, so it is right to be in the left lane.",
        ru: "Легковой поворачивает налево, поэтому левую полосу он занял правильно.",
      },
    },
    {
      id: "moto",
      ...MOTORCYCLE,
      x: 410,
      y: 336,
      numberRight: true,
      go: 5,
      mark: "go",
      label: { ka: "მოტოციკლი", en: "Motorcycle", ru: "Мотоцикл" },
      caption: {
        ka: "მოტოციკლი პირდაპირ მარჯვენა ზოლით მიდის: ისიც წესს იცავს.",
        en: "The motorcycle goes straight on in the right lane: it follows the rules too.",
        ru: "Мотоцикл едет прямо по правой полосе: он тоже не нарушает.",
      },
    },
    {
      id: "lorry",
      ...truck({ cab: "#4a3f3a" }),
      x: 180,
      y: 184,
      stays: true,
      forbidden: [],
      numberRight: true,
      go: 8,
      mark: "stop",
      label: { ka: "სატვირთო", en: "Lorry", ru: "Грузовой" },
      caption: {
        ka: "მარცხენა ზოლში ყოფნის უფლება სატვირთოს მხოლოდ მოხვევის ან მობრუნების დროს აქვს.",
        en: "A lorry may use the left lane only to turn left or to make a U-turn.",
        ru: "Грузовому левая полоса разрешена только для поворота налево или разворота.",
      },
    },
  ],
});
