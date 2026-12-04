import { GREEN_TRACTOR } from "../farm";
import { SpeedTag } from "../lorries";
import { Guardrail, NoOvertakingSign, TownEndSign } from "../roadside";
import { roadway } from "../roadway";
import { BLACK_CAR } from "../vehicles";

/**
 * Ticket 302, copied from its photo: the sign "no overtaking" doesn't count for vehicles slower than 30 km/h, and the
 * tractor drives at 25. The centre line is dashed and nobody comes the other way.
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
    [60, 60, 38],
    [170, 85, 32],
    [290, 50, 38],
    [420, 80, 34],
    [550, 50, 38],
    [680, 85, 32],
    [800, 50, 38],
    [930, 80, 34],
    [70, 470, 38],
    [190, 495, 32],
    [790, 470, 36],
    [910, 490, 38],
  ],
  objects: (
    <>
      <Guardrail x={-10} y={140} width={1026} />
      <Guardrail x={-10} y={352} width={1026} />
      <NoOvertakingSign x={610} y={450} />
      <TownEndSign x={430} y={450} names={["გალი", "GALI"]} />
    </>
  ),
  vehicles: [
    {
      id: "black",
      ...BLACK_CAR,
      x: 90,
      y: 279,
      cruise: 90,
      speed: 245,
      shifts: [[95, 331, 213], [620, 856, 279]],
      blinker: "left",
      go: 0.2,
      mark: "go",
      label: { ka: "მსუბუქი", en: "Car", ru: "Легковой" },
      caption: {
        ka: "გასწრების ამკრძალავი ნიშანი 30 კმ/სთ-ზე ნელა მოძრავ ტრაქტორზე არ ვრცელდება.",
        en: "The no-overtaking sign does not apply to a tractor slower than 30 km/h.",
        ru: "Знак «Обгон запрещён» не действует на трактор, который едет медленнее 30 км/ч.",
      },
    },
    {
      id: "tractor",
      art: (
        <>
          {GREEN_TRACTOR.art}
          <SpeedTag text="25 km/h" />
        </>
      ),
      size: GREEN_TRACTOR.size,
      x: 280,
      y: 279,
      traffic: true,
      cruise: 92,
      speed: 92,
      leaving: 92,
      go: 0,
    },
  ],
});
