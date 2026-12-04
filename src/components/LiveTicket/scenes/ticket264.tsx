import { ART } from "../art";
import { KeeperHouse, LevelCrossing, RailCross, RailwaySign } from "../crossings";
import { roadway } from "../roadway";
import { BLUE_CAR, truck } from "../vehicles";

/**
 * Ticket 264, copied from its photo: the blue car is behind a truck that is already at the level crossing (the plate with
 * one stripe is beside them), and there overtaking is forbidden.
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
    [60, 60, 40],
    [160, 95, 34],
    [270, 50, 38],
    [390, 85, 34],
    [510, 60, 38],
    [440, 490, 34],
    [880, 480, 36],
  ],
  surface: <rect y={312} width={1006} height={33} fill={ART.road} />,
  objects: (
    <>
      <LevelCrossing tracks={[660, 736]} top={180} bottom={345} />
      <KeeperHouse x={810} y={40} />
      <RailwaySign x={330} y={462} stripes={1} />
      <RailCross x={574} y={404} />
    </>
  ),
  vehicles: [
    {
      id: "blue",
      ...BLUE_CAR,
      x: 250,
      y: 279,
      follows: "truck",
      closing: 45,
      forbidden: [[255, 491, 213], [690, 926, 279]],
      go: 0,
      still: 0.3,
      mark: "stop",
      label: { ka: "მსუბუქი", en: "Car", ru: "Легковой" },
      caption: {
        ka: "რკინიგზის გადასასვლელზე და მის წინ 100 მეტრზე ახლოს გასწრება აკრძალულია.",
        en: "Overtaking is forbidden on a level crossing and less than 100 m before it.",
        ru: "На железнодорожном переезде и ближе чем за 100 м перед ним обгон запрещён.",
      },
    },
    {
      id: "truck",
      ...truck({ cab: "#2f6fe0", bed: "#5a5f66", inside: "#4b5056" }),
      x: 445,
      y: 279,
      traffic: true,
      cruise: 95,
      speed: 170,
      go: 3.4,
    },
  ],
});
