import { CountdownPlate, RailwaySign } from "../crossings";
import { RED_TANKER } from "../lorries";
import { Distance } from "../roadside";
import { roadway } from "../roadway";
import { GREEN_CAR } from "../vehicles";

/**
 * Ticket 434, copied from its photo: the plate with three stripes stands with the first warning sign, at least 150 m
 * before the level crossing. Overtaking is only forbidden in the last 100 m.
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
    [50, 66, 38],
    [181, 67, 37],
    [301, 75, 33],
    [410, 70, 37],
    [534, 77, 32],
    [641, 66, 34],
    [749, 43, 38],
    [50, 488, 34],
    [175, 491, 40],
    [290, 467, 36],
  ],
  objects: (
    <>
      <CountdownPlate x={930} y={100} stripes={2} />
      <CountdownPlate x={930} y={392} stripes={2} />
      <RailwaySign x={400} y={460} stripes={3} />
      <Distance from={460} to={1010} y={458} text="≥ 150 m" open />
    </>
  ),
  vehicles: [
    {
      id: "green",
      ...GREEN_CAR,
      x: 90,
      y: 279,
      cruise: 85,
      speed: 240,
      shifts: [[95, 331, 213], [630, 866, 279]],
      blinker: "left",
      go: 0.3,
      mark: "go",
      label: { ka: "მსუბუქი", en: "Car", ru: "Легковой" },
      caption: {
        ka: "რკინიგზის გადასასვლელამდე ჯერ 100 მეტრზე მეტია, ამიტომ გასწრება შეიძლება.",
        en: "The level crossing is still more than 100 m away, so overtaking is allowed.",
        ru: "До железнодорожного переезда ещё больше 100 м, поэтому обгон не запрещён.",
      },
    },
    {
      id: "tanker",
      ...RED_TANKER,
      x: 290,
      y: 279,
      traffic: true,
      cruise: 75,
      speed: 170,
      go: 3.1,
    },
  ],
});
