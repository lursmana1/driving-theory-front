import { ART } from "../art";
import { roadway } from "../roadway";
import { BLUE_CAR, RED_CAR } from "../vehicles";
import { OneWaySign, ParkingBays } from "../yards";

/**
 * Ticket 360, copied from its photo (not turned: the cars drive to the right there too): both leave a car park through
 * one narrow exit onto the road, the red one is on the blue one's right.
 */
export default roadway({
  lane: 80,
  oncoming: 0,
  ours: 2,
  centreY: 440,
  scale: 0.8,
  trees: [
    [420, 92, 34],
    [500, 88, 30],
  ],
  surface: (
    <>
      <path
        d="M-10 126H540Q590 126 620 168Q650 214 700 214H1016V552H-10V440H700Q752 440 752 414Q752 388 700 388H-10Z"
        fill={ART.road}
        stroke={ART.kerb}
        strokeWidth={7}
      />
      <rect y={-10} width={360} height={78} fill={ART.roofEdge} />
      <rect y={-10} width={353} height={71} fill={ART.roof} />
      <rect x={560} y={-10} width={456} height={120} fill={ART.roofEdge} />
      <rect x={567} y={-10} width={449} height={113} fill={ART.roof} />
    </>
  ),
  markings: <path d="M6 520H1006" strokeDasharray="36 30" />,
  objects: (
    <>
      <ParkingBays x={40} y={306} count={6} length={80} />
      <OneWaySign x={690} y={414} />
    </>
  ),
  vehicles: [
    {
      id: "red",
      ...RED_CAR,
      x: 180,
      y: 262,
      shifts: [[320, 620, 306]],
      speed: 150,
      numberRight: true,
      go: 0,
      label: { ka: "წითელი", en: "Red", ru: "Красный" },
      caption: {
        ka: "გავლის რიგი აქ დადგენილი არ არის. წითელი მარჯვნივაა, ამიტომ პირველი გადის.",
        en: "No order is set here. The red car is on the right, so it goes first.",
        ru: "Очерёдность здесь не установлена. Красный справа, поэтому он едет первым.",
      },
    },
    {
      id: "blue",
      ...BLUE_CAR,
      x: 250,
      y: 180,
      shifts: [[320, 640, 302]],
      speed: 150,
      go: 2.8,
      label: { ka: "ლურჯი", en: "Blue", ru: "Синий" },
      caption: {
        ka: "ლურჯი მარჯვნიდან მოახლოებულ წითელს უთმობს და მის შემდეგ გადის.",
        en: "The blue car gives way to the red one on its right and goes after it.",
        ru: "Синий уступает красному, который приближается справа, и едет после него.",
      },
    },
  ],
});
