import { NoMotorcyclesSign } from "../placesD";
import { NoOvertakingSign } from "../roadside";
import { roadway } from "../roadway";
import { BLACK_CAR, MOPED } from "../vehicles";

/**
 * Ticket 509, copied from its photo: one wide lane each way and a solid line. The signs forbid motorcycles and overtaking, but a moped may be
 * overtaken without going to the oncoming side.
 */
export default roadway({
  lane: 124,
  oncoming: 1,
  ours: 1,
  centreY: 196,
  centre: "solid",
  scale: 0.76,
  objects: (
    <>
      <NoMotorcyclesSign x={300} y={388} />
      <NoOvertakingSign x={300} y={484} />
    </>
  ),
  trees: [
    [80, 34, 28],
    [230, 34, 26],
    [390, 34, 28],
    [550, 34, 26],
    [710, 34, 28],
    [880, 34, 26],
    [80, 440, 34],
    [480, 430, 32],
    [640, 440, 34],
    [800, 430, 32],
    [950, 440, 34],
  ],
  vehicles: [
    {
      id: "car",
      ...BLACK_CAR,
      x: 150,
      y: 278,
      speed: 170,
      shifts: [[165, 385, 226]],
      blinker: "left",
      go: 0,
      still: 1.7,
      mark: "go",
      label: { ka: "მსუბუქი", en: "Car", ru: "Легковой" },
      caption: {
        ka: "მოპედის გასწრებას ნიშანი არ კრძალავს, თუ შემხვედრ ზოლში არ გადახვალ.",
        en: "The sign lets you overtake a moped if you don't go into the oncoming lane.",
        ru: "Знак разрешает обогнать мопед, если не выезжать на встречную полосу.",
      },
    },
    {
      id: "moped",
      ...MOPED,
      x: 480,
      y: 296,
      stays: true,
      numberRight: true,
      go: 4,
      mark: "stop",
      label: { ka: "მოპედი", en: "Moped", ru: "Мопед" },
      caption: {
        ka: "მოპედს კი აქ მოძრაობა ეკრძალება: ამას ზედა ნიშანი აჩვენებს.",
        en: "But the moped may not drive here: that is what the upper sign says.",
        ru: "А мопеду здесь ехать запрещено: об этом говорит верхний знак.",
      },
    },
  ],
});
