import { KeeperHouse, LevelCrossing, RailCross, RailwaySign, SideRoad } from "../crossings";
import { roadway } from "../roadway";
import { BLUE_CAR, RED_CAR } from "../vehicles";

/**
 * Ticket 418, copied from its photo: wide gravel places on both sides, then a level crossing with the red car on it.
 * The blue car is right before it, where overtaking is
 * forbidden, and it has to stop for the red lamp.
 */
export default roadway({
  lane: 66,
  oncoming: 1,
  ours: 1,
  centreY: 246,
  centre: "dashed",
  country: true,
  scale: 0.62,
  markings: <></>,
  trees: [
    [60, 46, 39],
    [448, 42, 34],
    [820, 41, 31],
    [926, 61, 32],
    [840, 473, 39],
  ],
  objects: (
    <>
      <SideRoad x={235} edge={180} width={230} fill="#a89c80" up />
      <SideRoad x={235} edge={312} width={230} fill="#a89c80" />
      <LevelCrossing tracks={[620, 696]} top={180} bottom={312} />
      <KeeperHouse x={372} y={420} />
      <RailwaySign x={54} y={462} stripes={1} />
      <RailCross x={541} y={400} lamps lit="right" />
    </>
  ),
  vehicles: [
    {
      id: "blue",
      ...BLUE_CAR,
      x: 360,
      y: 279,
      cruise: 70,
      haltsAt: 505,
      forbidden: [[365, 601, 213], [740, 976, 279]],
      go: 0,
      still: 0.3,
      mark: "stop",
      label: { ka: "ლურჯი", en: "Blue", ru: "Синий" },
      caption: {
        ka: "ლურჯი უკვე რკინიგზის გადასასვლელთანაა, იქ კი გასწრება აკრძალულია.",
        en: "The blue car is already at the level crossing, where overtaking is forbidden.",
        ru: "Синий уже у железнодорожного переезда, а там обгон запрещён.",
      },
    },
    {
      id: "red",
      ...RED_CAR,
      x: 640,
      y: 279,
      traffic: true,
      cruise: 95,
      speed: 170,
      go: 1,
    },
  ],
});
