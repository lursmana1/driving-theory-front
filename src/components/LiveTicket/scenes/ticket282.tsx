import { SideRoad } from "../crossings";
import { EqualRoadsSign } from "../roadside";
import { roadway } from "../roadway";
import { GREY_CAR, MOTORCYCLE, RED_CAR } from "../vehicles";

/**
 * Ticket 282, copied from its photo: a motorcycle without a sidecar right before a crossing of equal roads.
 * Two-wheelers may be overtaken there too, and the red car even stays in its lane.
 */
export default roadway({
  lane: 92,
  oncoming: 1,
  ours: 1,
  centreY: 246,
  centre: "dashed",
  country: true,
  scale: 0.75,
  trees: [
    [50, 54, 34],
    [175, 81, 32],
    [299, 52, 40],
    [407, 52, 40],
    [751, 42, 38],
    [882, 51, 34],
    [290, 476, 37],
    [403, 464, 37],
    [750, 453, 31],
    [875, 460, 34],
  ],
  objects: (
    <>
      <SideRoad x={610} edge={154} width={80} up line />
      <SideRoad x={610} edge={338} width={80} line />
      <EqualRoadsSign x={170} y={448} />
    </>
  ),
  vehicles: [
    {
      id: "red",
      ...RED_CAR,
      x: 150,
      y: 288,
      cruise: 95,
      speed: 235,
      shifts: [[175, 315, 271], [800, 940, 288]],
      blinker: "left",
      go: 0.2,
      mark: "go",
      label: { ka: "მსუბუქი", en: "Car", ru: "Легковой" },
      caption: {
        ka: "გზაჯვარედინის წინაც შეიძლება ორთვლიანი უეტლო მოტოციკლის გასწრება.",
        en: "A motorcycle without a sidecar may be overtaken even right before a junction.",
        ru: "Двухколёсный мотоцикл без коляски можно обгонять даже перед перекрёстком.",
      },
    },
    {
      id: "moto",
      ...MOTORCYCLE,
      x: 350,
      y: 316,
      traffic: true,
      cruise: 90,
      speed: 170,
      go: 2.8,
    },
    {
      id: "grey",
      ...GREY_CAR,
      x: 930,
      y: 200,
      oncoming: true,
      traffic: true,
      cruise: 170,
      speed: 170,
      go: 0,
    },
  ],
});
