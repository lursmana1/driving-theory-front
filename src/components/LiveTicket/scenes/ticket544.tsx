import { Motorcycle } from "../art";
import { TowRope } from "../lorries";
import { NoTrailerSign, withTowed } from "../placesD";
import { Guardrail, SteepAscentSign } from "../roadside";
import { roadway } from "../roadway";
import { RED_CAR, truck, VAN } from "../vehicles";

/**
 * Ticket 544, copied from its photo: three lanes, the middle one is for both directions. The yellow one overtakes in it; the red car tows a
 * motorcycle, and the sign forbids towing.
 */
const scene = roadway({
  lane: 74,
  oncoming: 1,
  ours: 2,
  centreY: 178,
  country: true,
  scale: 0.66,
  markings: (
    <>
      <path d="M0 110H1006M0 320H1006M0 183H1006" />
      <path d="M6 173H1006M6 252H1006" strokeDasharray="30 22" />
    </>
  ),
  trees: [
    [60, 22, 30],
    [190, 12, 34],
    [320, 24, 30],
    [460, 14, 34],
    [600, 24, 30],
    [740, 12, 34],
    [880, 24, 32],
    [380, 480, 34],
    [500, 445, 30],
    [640, 450, 34],
    [760, 490, 36],
    [900, 450, 34],
  ],
  objects: (
    <>
      <Guardrail x={0} y={66} width={1010} />
      <Guardrail x={0} y={364} width={1010} />
      <SteepAscentSign x={110} y={452} percent={10} />
      <NoTrailerSign x={240} y={454} />
    </>
  ),
  vehicles: [
    {
      id: "yellow",
      ...VAN,
      x: 900,
      y: 141,
      oncoming: true,
      cruise: 45,
      speed: 240,
      shifts: [[770, 510, 215]],
      blinker: "left",
      go: 2.6,
      still: 4.5,
      mark: "go",
      label: { ka: "ყვითელი, სატვირთო", en: "Yellow, truck", ru: "Жёлтый, грузовик" },
      caption: {
        ka: "შუა ზოლი გასწრებისთვისაცაა, ამიტომ ყვითელს სატვირთოს გასწრება შეუძლია.",
        en: "The middle lane may be used to overtake, so the yellow one may pass the truck.",
        ru: "Средняя полоса служит и для обгона, поэтому жёлтый может обогнать грузовик.",
      },
    },
    {
      id: "truck",
      ...truck({ cab: "#35b3d6", bed: "#2f6f86", inside: "#27596b", box: true }),
      x: 560,
      y: 141,
      oncoming: true,
      numberRight: true,
      cruise: 45,
      speed: 200,
      go: 5.4,
    },
    {
      id: "red",
      ...RED_CAR,
      x: 300,
      y: 286,
      stays: true,
      numberRight: true,
      go: 7,
      mark: "stop",
      label: { ka: "წითელი", en: "Red", ru: "Красный" },
      caption: {
        ka: "წითელი მოტოციკლს ბუქსირებს, მრგვალი ნიშანი კი ბუქსირებასაც კრძალავს.",
        en: "The red car is towing a motorcycle, and the round sign forbids towing too.",
        ru: "Красный буксирует мотоцикл, а круглый знак запрещает и буксировку.",
      },
    },
    {
      id: "towed",
      art: (
        <>
          <TowRope from={42} length={88} />
          <Motorcycle body="#3fa535" sidecar />
        </>
      ),
      size: [86, 60],
      x: 173,
      y: 286,
      stays: true,
      go: 7,
      traffic: true,
    },
  ],
});

export default withTowed(scene, "towed", "red");
