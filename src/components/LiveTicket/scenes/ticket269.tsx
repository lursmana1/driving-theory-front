import { SideRoad } from "../crossings";
import { GiveWaySign, MinorRoadSign } from "../roadside";
import { roadway } from "../roadway";
import { GREY_CAR, RED_CAR, truck } from "../vehicles";

/**
 * Ticket 269, copied from its photo: the sign 1.7.1 says that the side roads are minor ones. The grey car is on the
 * main road and has priority at the junction, so it may overtake there.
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
    [50, 51, 30],
    [170, 40, 32],
    [281, 39, 30],
    [413, 81, 32],
    [785, 53, 31],
    [899, 67, 35],
    [60, 476, 37],
    [179, 471, 36],
    [780, 486, 36],
    [909, 472, 35],
  ],
  objects: (
    <>
      <SideRoad x={600} edge={180} width={84} fill="#a89c80" up />
      <SideRoad x={600} edge={312} width={84} fill="#a89c80" />
      <MinorRoadSign x={330} y={448} />
      <GiveWaySign x={690} y={390} />
      <GiveWaySign x={510} y={110} />
    </>
  ),
  vehicles: [
    {
      id: "grey",
      ...GREY_CAR,
      x: 90,
      y: 279,
      cruise: 85,
      speed: 240,
      shifts: [[95, 331, 213], [630, 866, 279]],
      blinker: "left",
      go: 0.2,
      mark: "go",
      label: { ka: "რუხი", en: "Grey", ru: "Серый" },
      caption: {
        ka: "რუხი მთავარ გზაზეა და გზაჯვარედინზე უპირატესობით სარგებლობს: გასწრება შეუძლია.",
        en: "The grey car has priority at the junction (main road), so it may overtake.",
        ru: "Серый на главной дороге, и на перекрёстке преимущество у него: обгон разрешён.",
      },
    },
    {
      id: "truck",
      ...truck({ cab: "#3fa535", bed: "#5a5f66", inside: "#4b5056" }),
      x: 290,
      y: 279,
      traffic: true,
      cruise: 80,
      speed: 190,
      go: 2.8,
    },
    {
      id: "red",
      ...RED_CAR,
      x: 600,
      y: 394,
      heading: -90,
      moves: [20],
      parked: true,
      traffic: true,
      go: 4.4,
    },
  ],
});
