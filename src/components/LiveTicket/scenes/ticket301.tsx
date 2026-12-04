import { ART } from "../art";
import { ChildrenSign, HumpSign } from "../roadside";
import { roadway } from "../roadway";
import { BLUE_CAR, RED_CAR, VAN } from "../vehicles";

/**
 * Ticket 301, copied from its photo: the red car has started to overtake the yellow minibus. Whoever is overtaking
 * may not be overtaken, so the blue car has to wait behind.
 */
export default roadway({
  lane: 96,
  oncoming: 1,
  ours: 1,
  centreY: 246,
  centre: "dashed",
  scale: 0.68,
  grass: [[0, 0, 1006, 78], [0, 440, 1006, 102]],
  trees: [
    [50, 42, 30],
    [172, 35, 25],
    [281, 36, 25],
    [406, 32, 29],
    [534, 34, 30],
    [660, 39, 29],
    [788, 30, 27],
    [906, 33, 24],
    [50, 504, 30],
    [180, 492, 25],
    [740, 498, 29],
    [850, 505, 28],
  ],
  objects: (
    <>
      <path d="M590 156V336" stroke={ART.kerb} strokeWidth={9} strokeDasharray="9 7" />
      <ChildrenSign x={300} y={462} />
      <HumpSign x={600} y={462} />
    </>
  ),
  vehicles: [
    {
      id: "red",
      ...RED_CAR,
      x: 270,
      y: 294,
      cruise: 100,
      speed: 178,
      shifts: [[275, 530, 222], [690, 945, 294]],
      blinker: "left",
      go: 0,
      still: 1.1,
      mark: "go",
      label: { ka: "წითელი", en: "Red", ru: "Красный" },
      caption: {
        ka: "წითელს ყვითლის გასწრება უკვე დაწყებული აქვს.",
        en: "The red car has already started to overtake the yellow one.",
        ru: "Красный уже начал обгонять жёлтый.",
      },
    },
    {
      id: "blue",
      ...BLUE_CAR,
      x: 110,
      y: 294,
      follows: "van",
      numberRight: true,
      forbidden: [[115, 492, 186], [600, 977, 294]],
      go: 2.1,
      still: 2.3,
      mark: "stop",
      label: { ka: "ლურჯი", en: "Blue", ru: "Синий" },
      caption: {
        ka: "ვინც სხვას უსწრებს, მისი გასწრება აკრძალულია, ამიტომ ლურჯი უკან რჩება.",
        en: "Whoever is overtaking may not be overtaken, so the blue car stays behind.",
        ru: "Того, кто сам обгоняет, обгонять нельзя, поэтому синий остаётся сзади.",
      },
    },
    {
      id: "van",
      ...VAN,
      x: 485,
      y: 294,
      traffic: true,
      cruise: 58,
      speed: 190,
      go: 3.6,
    },
  ],
});
