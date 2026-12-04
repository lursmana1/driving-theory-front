import { ART } from "../art";
import { Crosswalk, SideRoad } from "../crossings";
import { roadway } from "../roadway";
import { BLUE_CAR, RED_CAR } from "../vehicles";

/**
 * Ticket 273, copied from its photo: at a junction the red car wants to pass the blue one on its right. That would
 * only be allowed if the blue car were turning left, and it goes straight on.
 */
export default roadway({
  lane: 116,
  oncoming: 1,
  ours: 1,
  centreY: 246,
  centre: "solid",
  scale: 0.75,
  trees: [
    [60, 35, 25],
    [168, 38, 29],
    [300, 37, 27],
    [60, 503, 25],
    [184, 497, 30],
    [314, 498, 27],
    [760, 42, 26],
    [882, 34, 30],
    [760, 502, 26],
    [888, 496, 29],
  ],
  objects: (
    <>
      <path d="M0 100H380M0 392H380M690 100H1006M690 392H1006" stroke="#a8443f" strokeWidth={24} />
      <rect x={330} y={136} width={400} height={220} fill={ART.road} />
      <SideRoad x={530} edge={130} width={190} kerb up />
      <SideRoad x={530} edge={362} width={190} kerb />
      <Crosswalk x={370} top={124} bottom={366} width={54} />
      <Crosswalk x={690} top={124} bottom={366} width={54} />
      <path d="M442 66H618M442 426H618" stroke={ART.marking} strokeWidth={50} strokeDasharray="13 12" />
    </>
  ),
  vehicles: [
    {
      id: "red",
      ...RED_CAR,
      x: 180,
      y: 334,
      follows: "blue",
      closing: 40,
      forbidden: [[480, 690, 278]],
      go: 0,
      still: 0.3,
      mark: "stop",
      label: { ka: "წითელი", en: "Red", ru: "Красный" },
      caption: {
        ka: "მარჯვნიდან მხოლოდ მარცხნივ მომხვევს უსწრებენ, ლურჯი კი პირდაპირ მიდის.",
        en: "Only a car turning left may be passed on the right, and the blue one goes straight.",
        ru: "Справа обгоняют, только если передний поворачивает налево, а синий едет прямо.",
      },
    },
    {
      id: "blue",
      ...BLUE_CAR,
      x: 370,
      y: 278,
      traffic: true,
      cruise: 105,
      speed: 170,
      go: 3,
    },
  ],
});
