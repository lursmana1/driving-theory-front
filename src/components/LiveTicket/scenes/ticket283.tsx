import { SideRoad } from "../crossings";
import { BLUE_SIDECAR } from "../lorries";
import { EqualRoadsSign } from "../roadside";
import { roadway } from "../roadway";
import { BLACK_CAR, RED_CAR } from "../vehicles";

/**
 * Ticket 283, copied from its photo: the same crossing of equal roads as in 282, but this motorcycle has a sidecar,
 * so the black car may not overtake it there.
 */
export default roadway({
  lane: 78,
  oncoming: 1,
  ours: 1,
  centreY: 246,
  centre: "dashed",
  country: true,
  scale: 0.68,
  trees: [
    [50, 44, 39],
    [176, 79, 38],
    [287, 55, 34],
    [400, 42, 40],
    [518, 57, 37],
    [774, 63, 36],
    [902, 45, 34],
    [290, 478, 31],
    [414, 487, 36],
    [764, 461, 34],
    [890, 488, 33],
  ],
  objects: (
    <>
      <SideRoad x={610} edge={168} width={80} up line />
      <SideRoad x={610} edge={324} width={80} line />
      <EqualRoadsSign x={170} y={448} />
    </>
  ),
  vehicles: [
    {
      id: "black",
      ...BLACK_CAR,
      x: 200,
      y: 285,
      follows: "moto",
      closing: 45,
      forbidden: [[205, 477, 207], [690, 962, 285]],
      go: 0,
      still: 0.3,
      mark: "stop",
      label: { ka: "მსუბუქი", en: "Car", ru: "Легковой" },
      caption: {
        ka: "მოტოციკლს ეტლი აქვს, ამიტომ გზაჯვარედინის წინ მისი გასწრება აკრძალულია.",
        en: "The motorcycle has a sidecar, so it may not be overtaken before a junction.",
        ru: "У мотоцикла есть коляска, поэтому обгонять его перед перекрёстком запрещено.",
      },
    },
    {
      id: "moto",
      ...BLUE_SIDECAR,
      x: 390,
      y: 281,
      traffic: true,
      cruise: 115,
      speed: 175,
      go: 3,
    },
    {
      id: "red",
      ...RED_CAR,
      x: 930,
      y: 207,
      oncoming: true,
      traffic: true,
      cruise: 170,
      speed: 170,
      go: 0,
    },
  ],
});
