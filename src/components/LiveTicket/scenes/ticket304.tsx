import { GREEN_TRACTOR } from "../farm";
import { SpeedTag } from "../lorries";
import { treeRow } from "../placesC";
import { NoOvertakingSign } from "../roadside";
import { roadway } from "../roadway";
import { BLUE_CAR, BUS, MOPED } from "../vehicles";

/**
 * Ticket 304, copied from its photo: the broken line of the double one is on the bus's side, and the tractor drives slower than
 * 30 km/h. The blue car has two lanes of its own.
 */
export default roadway({
  lane: 74,
  oncoming: 2,
  ours: 1,
  centreY: 274,
  scale: 0.62,
  grass: [[0, 0, 1006, 96], [0, 400, 1006, 142]],
  trees: [...treeRow(44), ...treeRow(485, 220)],
  markings: (
    <>
      <path d="M6 200H1006" strokeDasharray="30 22" />
      <path d="M0 269H1006" strokeWidth={4} />
      <path d="M6 279H1006" strokeWidth={4} strokeDasharray="30 22" />
    </>
  ),
  objects: <NoOvertakingSign x={110} y={460} />,
  vehicles: [
    {
      id: "blue",
      ...BLUE_CAR,
      x: 820,
      y: 237,
      oncoming: true,
      speed: 230,
      shifts: [[470, 190, 163]],
      go: 0,
      mark: "go",
      label: { ka: "ლურჯი", en: "Blue", ru: "Синий" },
      caption: {
        ka: "ლურჯი მოპედს საკუთარი მხარის მეორე ზოლით უსწრებს: ეს ნებადართულია.",
        en: "The blue car overtakes in the second lane of its own side, which is allowed.",
        ru: "Синий обгоняет мопед по второй полосе своей стороны: это разрешено.",
      },
    },
    {
      id: "bus",
      ...BUS,
      x: 130,
      y: 311,
      speed: 190,
      shifts: [[170, 450, 237], [700, 980, 311]],
      blinker: "left",
      go: 3.6,
      still: 5.8,
      mark: "go",
      label: { ka: "ავტობუსი", en: "Bus", ru: "Автобус" },
      caption: {
        ka: "ნიშანი 30 კმ/სთ-ზე ნელა მოძრავი ტრაქტორის გასწრებას არ კრძალავს.",
        en: "The sign does not forbid overtaking a tractor slower than 30 km/h.",
        ru: "Знак не запрещает обгонять трактор, который едет медленнее 30 км/ч.",
      },
    },
    {
      id: "tractor",
      ...GREEN_TRACTOR,
      art: (
        <>
          {GREEN_TRACTOR.art}
          <SpeedTag text="25 km/h" y={62} />
        </>
      ),
      x: 430,
      y: 311,
      traffic: true,
      cruise: 20,
      speed: 170,
      go: 8,
    },
    {
      id: "moped",
      ...MOPED,
      art: (
        <>
          {MOPED.art}
          <g transform="rotate(180)">
            <SpeedTag text="35 km/h" y={-46} />
          </g>
        </>
      ),
      x: 690,
      y: 163,
      oncoming: true,
      traffic: true,
      cruise: 55,
      speed: 170,
      go: 3,
    },
  ],
});
