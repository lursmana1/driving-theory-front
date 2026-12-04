import { BusWord, disabledCar } from "../placesD";
import { BusLaneSign } from "../roadside";
import { roadway } from "../roadway";
import { LIGHT_BLUE_CAR } from "../vehicles";

/**
 * Ticket 484, copied from its photo: the right lane is a bus lane. Both cars have to leave it, the one with the badge of a person with a
 * disability too.
 */
export default roadway({
  lane: 72,
  oncoming: 2,
  ours: 2,
  centreY: 240,
  centre: "solid",
  scale: 0.7,
  surface: <BusWord x={150} y={348} />,
  objects: <BusLaneSign x={330} y={472} />,
  trees: [
    [70, 40, 32],
    [220, 46, 34],
    [370, 40, 30],
    [520, 46, 34],
    [680, 40, 32],
    [840, 46, 34],
    [960, 36, 28],
    [80, 480, 32],
    [210, 470, 30],
    [470, 480, 34],
    [620, 470, 30],
    [780, 480, 34],
    [930, 470, 32],
  ],
  vehicles: [
    {
      id: "blue",
      ...LIGHT_BLUE_CAR,
      x: 420,
      y: 348,
      cruise: 60,
      shifts: [[480, 735, 276]],
      forbidden: [],
      blinker: "left",
      numberRight: true,
      go: 0.8,
      mark: "stop",
      label: { ka: "ლურჯი", en: "Blue", ru: "Синий" },
      caption: {
        ka: "ეს ზოლი მხოლოდ სამარშრუტო ტრანსპორტისთვისაა, ამიტომ ლურჯმა ის უნდა დატოვოს.",
        en: "This lane is only for public transport, so the blue car has to leave it.",
        ru: "Эта полоса только для маршрутного транспорта, синий должен её покинуть.",
      },
    },
    {
      id: "red",
      ...disabledCar("#cf2350", "#ab1b41"),
      x: 180,
      y: 348,
      cruise: 45,
      shifts: [[370, 625, 276]],
      forbidden: [],
      blinker: "left",
      numberRight: true,
      go: 3.6,
      still: 3.9,
      mark: "stop",
      label: { ka: "წითელი", en: "Red", ru: "Красный" },
      caption: {
        ka: "წითელსაც ეკრძალება: შშმ პირის ნიშანი ავტობუსის ზოლში სვლის უფლებას არ იძლევა.",
        en: "The red car may not use it either: a disability badge doesn't open the bus lane.",
        ru: "Красному тоже нельзя: знак «Инвалид» не открывает полосу для автобусов.",
      },
    },
  ],
});
