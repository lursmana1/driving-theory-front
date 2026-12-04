import { Crosswalk } from "../crossings";
import { MAN_DARK, WOMAN_DARK } from "../people";
import { roadway } from "../roadway";
import { BLACK_CAR, VAN } from "../vehicles";

/**
 * Ticket 289, copied from its photo: a street with a solid centre line. The minibus comes to a crosswalk, two pedestrians
 * are on it, so the black car may not overtake there.
 */
export default roadway({
  lane: 116,
  oncoming: 1,
  ours: 1,
  centreY: 256,
  centre: "solid",
  scale: 0.8,
  trees: [
    [70, 70, 34],
    [230, 60, 30],
    [420, 70, 34],
    [560, 60, 28],
    [860, 70, 34],
    [90, 470, 32],
    [250, 480, 34],
    [420, 470, 30],
    [560, 482, 28],
    [880, 470, 34],
  ],
  objects: <Crosswalk x={690} top={140} bottom={372} />,
  vehicles: [
    {
      id: "black",
      ...BLACK_CAR,
      x: 190,
      y: 335,
      follows: "van",
      closing: 50,
      forbidden: [[200, 400, 283]],
      go: 0,
      still: 0.3,
      mark: "stop",
      label: { ka: "მსუბუქი", en: "Car", ru: "Легковой" },
      caption: {
        ka: "ქვეითთა გადასასვლელზე გასწრება აკრძალულია, თუ მასზე ქვეითი მოძრაობს.",
        en: "Overtaking on a crosswalk is forbidden while a pedestrian is on it.",
        ru: "Обгон на пешеходном переходе запрещён, если по нему идёт пешеход.",
      },
    },
    {
      id: "van",
      ...VAN,
      x: 395,
      y: 337,
      traffic: true,
      cruise: 125,
      speed: 125,
      pause: { x: 580, until: 4.2 },
      go: 0,
    },
    { id: "man", ...MAN_DARK, x: 704, y: 165, to: 440, across: true, onFoot: true, traffic: true },
    { id: "woman", ...WOMAN_DARK, x: 676, y: 215, to: 480, across: true, onFoot: true, traffic: true },
  ],
});
