import { ART } from "../art";
import { KeeperHouse, LevelCrossing, OpenBarrier, RailCross } from "../crossings";
import { MIXER } from "../lorries";
import { roadway } from "../roadway";
import { RED_CAR } from "../vehicles";

/**
 * Ticket 432, copied from its photo: the red car and the concrete mixer have already left the level crossing behind
 * them. Overtaking is forbidden on it and before it, not after it.
 */
export default roadway({
  lane: 66,
  oncoming: 1,
  ours: 1,
  centreY: 246,
  centre: "dashed",
  country: true,
  scale: 0.62,
  trees: [
    [400, 62, 39],
    [515, 50, 32],
    [624, 76, 30],
    [738, 65, 37],
    [870, 71, 31],
    [250, 494, 30],
    [367, 488, 39],
    [471, 471, 37],
    [601, 489, 34],
    [725, 468, 30],
    [845, 489, 35],
    [951, 473, 35],
  ],
  surface: <rect y={312} width={1006} height={33} fill={ART.road} />,
  objects: (
    <>
      <LevelCrossing tracks={[90, 160]} top={180} bottom={345} />
      <KeeperHouse x={254} y={20} roof="#3f7357" edge="#2d5540" />
      <OpenBarrier x={222} y={146} up />
      <OpenBarrier x={26} y={370} />
      <RailCross x={40} y={500} lamps />
    </>
  ),
  vehicles: [
    {
      id: "red",
      ...RED_CAR,
      x: 230,
      y: 279,
      cruise: 85,
      speed: 240,
      shifts: [[235, 471, 213], [700, 936, 279]],
      blinker: "left",
      go: 0.2,
      mark: "go",
      label: { ka: "მსუბუქი", en: "Car", ru: "Легковой" },
      caption: {
        ka: "რკინიგზის გადასასვლელი უკვე გავლილია, მის შემდეგ კი გასწრება არ იკრძალება.",
        en: "The car is already past the level crossing, and the ban does not apply after it.",
        ru: "Железнодорожный переезд уже позади, а после него обгон не запрещён.",
      },
    },
    {
      id: "mixer",
      ...MIXER,
      x: 425,
      y: 279,
      traffic: true,
      cruise: 75,
      speed: 170,
      go: 3,
    },
  ],
});
