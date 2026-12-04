import { crossroad } from "../crossroad";
import { upwards, withActors, withTraffic } from "../placesD";
import { MOTORCYCLE, RED_CAR, truck } from "../vehicles";
import type { LiveScene } from "../types";

const SLOW = [
  { t: 0, d: 0, v: 55 },
  { t: 3, d: 180, v: 65 },
  { t: 5, d: 425, v: 180 },
];

/**
 * Ticket 1252, copied from its photo (without the plate under the sign): the truck and the motorcycle are already on the crossroad. The red car
 * may not overtake them there on the oncoming side, so it stays behind.
 */
const scene = crossroad({
  lanes: [68, 70],
  scale: 0.7,
  arms: {
    n: { in: 2, out: 2, centre: "double", crosswalk: true },
    e: { centre: "dashed", crosswalk: true, light: "red" },
    s: { in: 2, out: 2, centre: "double", crosswalk: true, stop: "line", sign: "main", light: "green" },
    w: { centre: "dashed", crosswalk: true, light: "red" },
  },
  buildings: [
    [0, 0, 250, 130],
    [760, 0, 246, 130],
  ],
  trees: [
    [300, 40, 24],
    [300, 110, 22],
    [705, 40, 24],
    [80, 430, 34],
    [200, 470, 34],
    [800, 440, 34],
    [920, 470, 34],
  ],
  vehicles: [
    {
      id: "red",
      ...RED_CAR,
      from: "s",
      to: "n",
      go: 1.1,
      mark: "stop",
      label: { ka: "წითელი", en: "Red", ru: "Красный" },
      caption: {
        ka: "შუქნიშნიან გზაჯვარედინზე გასწრება საპირისპირო ზოლში გასვლით აკრძალულია.",
        en: "On a junction with traffic lights you may not overtake on the oncoming side.",
        ru: "На перекрёстке со светофором обгонять с выездом на встречную полосу нельзя.",
      },
    },
    {
      id: "truck",
      ...truck({ cab: "#2f5d9c", bed: "#eef1f4", inside: "#c9d0d7", box: true }),
      from: "s",
      to: "n",
      ahead: 200,
      go: 0,
    },
    {
      id: "motorcycle",
      ...MOTORCYCLE,
      from: "s",
      to: "n",
      lane: 2,
      toLane: 2,
      ahead: 200,
      go: 0,
    },
  ],
});

/** Slower than usual, so there is time to see whom it would overtake. */
const slower: LiveScene = {
  ...withActors(withTraffic(scene, ["truck", "motorcycle"], "red"), {
    red: {
      forbidden: upwards([537, 455], [450, 210], -68),
      keys: [
        { t: 0, d: 0, v: 50 },
        { t: 1.5, d: 38, v: 0 },
        { t: 2, d: 38, v: 0 },
        { t: 4.6, d: 190, v: 110 },
        { t: 6.9, d: 560, v: 210 },
      ],
    },
    truck: { keys: SLOW },
    motorcycle: { keys: SLOW },
  }),
  duration: 6.9,
};

export default slower;
