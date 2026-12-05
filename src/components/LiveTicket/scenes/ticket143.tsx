import { crossroad } from "../crossroad";
import { withActors, withTraffic } from "../placesD";
import { DoubleDashes, Gantry } from "../placesG";
import { LaneLights, LaneSignal } from "../signals";
import { BLACK_CAR, BLUE_CAR } from "../vehicles";

/**
 * Ticket 143, copied from its photo: three lanes, the middle one is reversible and its signal shows the green arrow. The blue car
 * stands in the right lane; it shows both ways.
 */
const scene = withTraffic(
  crossroad({
    lanes: [70, 48],
    scale: 0.66,
    centreY: 262,
    arms: {
      n: { in: 1, out: 2, dividers: "none" },
      e: { crosswalk: true },
      s: { in: 2, out: 1, dividers: "none", crosswalk: true, light: "green" },
      w: { crosswalk: true },
    },
    buildings: [
      [0, 0, 300, 120],
      [800, 0, 206, 110],
    ],
    trees: [
      [380, 40, 24],
      [380, 130, 24],
      [700, 40, 24],
      [700, 130, 24],
      [90, 400, 30],
      [240, 470, 30],
    ],
    surface: (
      <>
        <DoubleDashes upright d="M503 196V-10M573 196V-10M503 388V552M573 388V552" />
        <Gantry y={64} from={424} to={652} x={538} lit={["down"]} />
        <LaneLights
          x={722}
          y={346}
          cell={134}
          lanes={[{ light: <LaneSignal x={0} y={8} scale={0.8} lit={["down"]} plain /> }, { art: BLUE_CAR.art }]}
        />
      </>
    ),
    vehicles: [
      {
        id: "b",
        ...BLUE_CAR,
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
        id: "black",
        ...BLACK_CAR,
        from: "n",
        to: "s",
        go: 0,
      },
      {
        id: "a",
        ...BLUE_CAR,
        copyOf: "b",
        from: "s",
        to: "n",
        lane: 2,
        shifts: [[-120, 135, -70]],
        go: 5.8,
        mark: "go",
        label: { ka: "შუა ზოლი (A)", en: "Middle lane (A)", ru: "Средняя полоса (A)" },
        caption: {
          ka: "A: შუა ზოლის თავზე მწვანე ისარი ანთია, ამიტომ შენთვის ისიც ღიაა.",
          en: "A: the green arrow above the middle lane is lit, so it is open to you too.",
          ru: "A: над средней полосой горит зелёная стрелка: она тоже открыта для тебя.",
        },
      },
    ],
  }),
  ["black"],
  "b",
);

export default withActors(scene, { a: { blinker: "left" } });
