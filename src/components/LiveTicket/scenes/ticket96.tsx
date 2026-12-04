import { crossroad } from "../crossroad";
import { pathLength, type MotionKey, type Segment } from "../motion";
import type { LiveActor, LiveScene } from "../types";
import { TRAM, WHITE_CAR } from "../vehicles";
import { TramWarningSign } from "../yards";

const SCALE = 0.75;
const RAILS_X = 872;
const HALF = TRAM.size[0] * SCALE;
/** The car goes on when the tram has left the side road. */
const GO = 4.4;

/**
 * Ticket 96, copied from its photo: the car turns right, and the tram line crosses the side road just after the junction.
 * So the car stops between the crosswalk and the rails.
 */
const junction = crossroad({
  lanes: [70, 78],
  scale: SCALE,
  arms: {
    n: { in: 2, out: 2, centre: "dashed", crosswalk: true },
    e: { crosswalk: true },
    s: { in: 2, out: 2, centre: "dashed", crosswalk: true, sign: "main" },
  },
  main: ["s", "e"],
  mainStep: -2, // never highlighted: here the rails decide
  plate: true,
  grass: [
    [700, 0, 306, 150],
    [700, 392, 306, 150],
  ],
  trees: [
    [740, 60, 26],
    [790, 110, 22],
    [960, 50, 28],
    [950, 480, 28],
  ],
  surface: (
    <>
      <path
        d={`M${RAILS_X - 14} -10V552M${RAILS_X + 14} -10V552`}
        stroke="#a9b2bb"
        strokeWidth={3}
      />
      <TramWarningSign x={760} y={440} />
    </>
  ),
  vehicles: [
    {
      id: "car",
      ...WHITE_CAR,
      from: "s",
      to: "e",
      lane: 2,
      go: GO,
      label: { ka: "მსუბუქი", en: "Car", ru: "Легковой" },
      caption: {
        ka: "მსუბუქი მარჯვნივ მოხვევის შემდეგ ლიანდაგთან ჩერდება და ტრამვაის ატარებს.",
        en: "After turning right, the car stops before the rails and lets the tram pass.",
        ru: "После поворота направо легковой останавливается у рельсов и пропускает трамвай.",
      },
    },
  ],
});

const [car] = junction.actors;
const length = pathLength(car.path);
const stop = length - (1006 + car.size[0] / 2 + 10 - 772);

const track: Segment[] = [{ type: "line", from: [RAILS_X, -160], to: [RAILS_X, 542 + 1.5 * HALF + 10] }];
const tramKeys = (from: number): MotionKey[] => [
  { t: 0, d: from, v: 130 },
  { t: 5.8, d: from + 5.8 * 130, v: 130 },
];
const tram: LiveActor = {
  id: "tram",
  art: <g transform={`scale(${SCALE})`}>{TRAM.art}</g>,
  size: [HALF, TRAM.size[1] * SCALE],
  path: track,
  keys: tramKeys(150),
  waitsAt: 190,
};

const scene: LiveScene = {
  ...junction,
  actors: [
    tram,
    {
      ...tram,
      id: "tram-back",
      partOf: "tram",
      art: <g transform={`scale(${SCALE})`}>{TRAM.back}</g>,
      keys: tramKeys(150 - HALF),
      waitsAt: 190 - HALF,
    },
    {
      ...car,
      keys: [
        { t: 0, d: 0, v: 90 },
        { t: 1, d: 100, v: 110 },
        { t: 1 + (stop - 160) / 110, d: stop - 60, v: 110 },
        { t: 2.1 + (stop - 160) / 110, d: stop, v: 0 },
        { t: GO, d: stop, v: 0 },
        { t: GO + (2 * (length - stop)) / 230, d: length, v: 230 },
      ],
    },
  ],
  steps: [
    {
      actors: ["tram"],
      start: 0,
      still: 2.2,
      label: { ka: "ტრამვაი", en: "Tram", ru: "Трамвай" },
      caption: {
        ka: "გზაჯვარედინის მიღმა, ლიანდაგის გადაკვეთაზე, უპირატესობა ტრამვაის აქვს.",
        en: "Where rails cross the road beyond a junction, the tram has priority.",
        ru: "Там, где рельсы пересекают дорогу за перекрёстком, преимущество у трамвая.",
      },
    },
    { ...junction.steps[0], still: GO + 0.9 },
  ],
  duration: GO + (2 * (length - stop)) / 230,
};

export default scene;
