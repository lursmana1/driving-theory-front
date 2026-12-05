import { ART, OnlySign } from "../art";
import { SideRoad } from "../crossings";
import { Sign } from "../crossroad";
import { treeRow } from "../placesC";
import { roadway } from "../roadway";
import { WHITE_CAR } from "../vehicles";

const CAR = { ...WHITE_CAR, x: 600, y: 274, go: 5.8 };

/**
 * Ticket 375, copied from its photo: the car has passed its turn to the right. It may neither turn back (A) nor reverse to it (B)
 * and drives on.
 */
export default roadway({
  lane: 88,
  oncoming: 1,
  ours: 1,
  centreY: 230,
  centre: "dashed",
  scale: 0.68,
  trees: [...treeRow(70), [90, 490, 32], [560, 440, 34], [700, 480, 32], [830, 430, 34], [950, 490, 32]],
  surface: (
    <>
      <SideRoad x={360} edge={318} width={120} kerb />
      <path d="M360 372V552" stroke={ART.marking} strokeWidth={5} />
      <path d="M368 366l8 -14l8 14zM386 366l8 -14l8 14z" fill={ART.marking} />
    </>
  ),
  objects: (
    <>
      <OnlySign x={210} y={380} way="upRight" />
      <Sign type="main" x={210} y={440} />
    </>
  ),
  vehicles: [
    {
      id: "a",
      ...CAR,
      copyOf: "a",
      // round, back along the other side and left into the side road
      wrongMoves: [20, [44, -180], 230, [60, -90], 190],
      shownFrom: 0,
      still: 1.6,
      mark: "stop",
      label: { ka: "მობრუნება (A)", en: "U-turn (A)", ru: "Разворот (A)" },
      caption: {
        ka: "A: ნიშანი მხოლოდ პირდაპირ ან მარჯვნივ გიშვებს, ამიტომ მობრუნება აკრძალულია.",
        en: "A: the sign allows only straight on or right, so a U-turn is forbidden.",
        ru: "A: знак разрешает только прямо или направо, поэтому разворот запрещён.",
      },
    },
    {
      id: "b",
      ...CAR,
      // the same car once more, for its second number and red route
      art: null,
      copyOf: "a",
      wrongMoves: [{ back: [340] }, 10, [60, 90], 130],
      numberRight: true,
      shownFrom: 3.4,
      still: 4.6,
      mark: "stop",
      label: { ka: "უკუსვლა (B)", en: "Reversing (B)", ru: "Задний ход (B)" },
      caption: {
        ka: "B: გზაჯვარედინზე უკუსვლა აკრძალულია, ამიტომ მძღოლი პირდაპირ მიდის.",
        en: "B: reversing at a junction is forbidden, so the driver goes straight on.",
        ru: "B: задний ход на перекрёстке запрещён, поэтому водитель едет прямо.",
      },
    },
  ],
});
