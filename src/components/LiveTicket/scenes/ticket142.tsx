import { crossroad } from "../crossroad";
import { CrosswalkSign } from "../placesD";
import { DoubleDashes, Gantry } from "../placesG";
import { LaneLights, LaneSignal } from "../signals";
import { WHITE_CAR } from "../vehicles";

/**
 * Ticket 142, copied from its photo: three lanes, the middle one is reversible and its signal is off. The car stands in the right
 * lane; it shows both ways. The same kind of road as in ticket 143.
 */
export default crossroad({
  lanes: [70, 48],
  scale: 0.66,
  centreY: 262,
  arms: {
    n: { in: 1, out: 2, dividers: "none", crosswalk: true },
    e: { crosswalk: true },
    s: { in: 2, out: 1, dividers: "none", crosswalk: true, sign: "main" },
    w: { crosswalk: true },
  },
  buildings: [
    [0, 0, 300, 120],
    [740, 0, 266, 120],
  ],
  trees: [
    [380, 40, 24],
    [380, 130, 24],
    [690, 40, 24],
    [690, 130, 24],
    [90, 400, 30],
    [240, 470, 30],
  ],
  surface: (
    <>
      <DoubleDashes upright d="M503 146V-10M573 146V-10M503 388V552M573 388V552" />
      <Gantry y={64} from={424} to={652} x={538} />
      <CrosswalkSign x={677} y={352} />
      <LaneLights
        x={722}
        y={346}
        cell={134}
        lanes={[{ light: <LaneSignal x={0} y={8} scale={0.8} plain /> }, { art: WHITE_CAR.art }]}
      />
    </>
  ),
  vehicles: [
    {
      id: "b",
      ...WHITE_CAR,
      copyOf: "b",
      from: "s",
      to: "n",
      lane: 2,
      toLane: 2,
      numberRight: true,
      go: 1.8,
      mark: "go",
      label: { ka: "მარჯვენა ზოლი (B)", en: "Right lane (B)", ru: "Правая полоса (B)" },
      caption: {
        ka: "B: მარჯვენა ზოლი შენი მიმართულებისაა: პირდაპირ წასვლა შეგიძლია.",
        en: "B: the right lane goes in your direction: you may drive straight on.",
        ru: "B: правая полоса твоего направления: можно ехать прямо.",
      },
    },
    {
      id: "a",
      ...WHITE_CAR,
      copyOf: "b",
      from: "s",
      to: "n",
      lane: 2,
      shifts: [[-120, 135, -70]],
      stays: true,
      go: 5.8,
      mark: "stop",
      label: { ka: "შუა ზოლი (A)", en: "Middle lane (A)", ru: "Средняя полоса (A)" },
      caption: {
        ka: "A: შუა ზოლის შუქნიშანი გამორთულია, ამიტომ ამ ზოლზე გასვლა აკრძალულია.",
        en: "A: the signal above the middle lane is off, so you must not enter this lane.",
        ru: "A: светофор над средней полосой выключен, поэтому выезжать на неё нельзя.",
      },
    },
  ],
});
