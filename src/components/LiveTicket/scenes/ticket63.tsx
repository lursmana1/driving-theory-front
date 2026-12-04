import { crossroad } from "../crossroad";
import { BLUE_CAR, BUS, CREAM_CAR, GREY_CAR, RED_CAR, VAN, WHITE_CAR, YELLOW_CAR } from "../vehicles";
import { OneWaySign } from "../yards";

/**
 * Ticket 63, copied from its photo: green with a give-way sign, the one-way road behind the junction is jammed. The minibus
 * turns left from the left lane, the grey car wants to go straight on.
 */
export default crossroad({
  lanes: [66, 56],
  scale: 0.64,
  centreY: 310,
  arms: {
    n: { in: 0, out: 2 },
    e: { in: 2, out: 1, crosswalk: true, light: "red" },
    s: {
      in: 2,
      out: 1,
      centre: "solid",
      dividers: "solid",
      crosswalk: true,
      stop: "line",
      light: "green",
      sign: "giveWay",
      bigLight: true,
    },
    w: { in: 1, out: 2 },
  },
  buildings: [[0, 0, 400, 130]],
  trees: [
    [730, 60, 24],
    [820, 120, 28],
    [950, 130, 24],
    [80, 450, 30],
    [230, 470, 26],
    [920, 470, 30],
  ],
  surface: <OneWaySign x={670} y={100} />,
  standing: [
    { art: BLUE_CAR.art, arm: "n", away: true, lane: 1, at: 52 },
    { art: CREAM_CAR.art, arm: "n", away: true, lane: 1, at: 146 },
    { art: YELLOW_CAR.art, arm: "n", away: true, lane: 2, at: 44 },
    { art: WHITE_CAR.art, arm: "n", away: true, lane: 2, at: 136 },
    { art: WHITE_CAR.art, arm: "e", lane: 1, at: 112 },
    { art: RED_CAR.art, arm: "e", lane: 2, at: 112 },
    { art: BUS.art, arm: "e", lane: 2, at: 240 },
  ],
  vehicles: [
    {
      id: "grey",
      ...GREY_CAR,
      from: "s",
      to: "n",
      lane: 2,
      toLane: 2,
      numberRight: true,
      stays: true,
      go: 1.8,
      mark: "stop",
      label: { ka: "რუხი", en: "Grey", ru: "Серый" },
      caption: {
        ka: "წინ საცობია: რუხი გზაჯვარედინზე გაჩერდებოდა და განივ მოძრაობას შეაფერხებდა.",
        en: "Jam ahead: the grey car would stop on the junction and block the cross traffic.",
        ru: "Впереди затор: серый встал бы на перекрёстке и помешал поперечному движению.",
      },
    },
    {
      id: "van",
      ...VAN,
      from: "s",
      to: "w",
      go: 5.6,
      mark: "go",
      label: { ka: "ყვითელი", en: "Yellow", ru: "Жёлтый" },
      caption: {
        ka: "მარცხნივ გზა თავისუფალია: ყვითელს მწვანეზე მოხვევა შეუძლია.",
        en: "The road on the left is free: the yellow minibus may turn on green.",
        ru: "Слева дорога свободна: жёлтый может повернуть на зелёный.",
      },
    },
  ],
});
