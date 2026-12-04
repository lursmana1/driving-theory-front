import { ART, TrafficLight } from "../art";
import { Crosswalk, SideRoad } from "../crossings";
import { roadway } from "../roadway";
import { GREY_CAR, RED_CAR, WHITE_CAR } from "../vehicles";

/**
 * Ticket 262, copied from its photo: at a junction with a green light the red car is overtaking the grey one, without
 * crossing the centre line. The white car would have to pass the red one on the oncoming side.
 */
export default roadway({
  lane: 66,
  oncoming: 2,
  ours: 2,
  centreY: 240,
  centre: "solid",
  scale: 0.66,
  grass: [[0, 0, 1006, 64], [0, 420, 260, 122], [760, 420, 246, 122]],
  trees: [
    [50, 34, 22],
    [165, 35, 28],
    [288, 30, 22],
    [408, 31, 25],
    [525, 26, 22],
    [632, 33, 27],
    [743, 38, 24],
    [849, 33, 24],
    [50, 502, 34],
    [173, 469, 39],
    [810, 468, 37],
    [917, 493, 32],
  ],
  objects: (
    <>
      <rect x={298} y={112} width={420} height={256} fill={ART.road} />
      <SideRoad x={508} edge={372} width={150} kerb />
      <Crosswalk x={335} top={106} bottom={374} width={56} />
      <Crosswalk x={681} top={106} bottom={374} width={56} />
      <path d="M440 440H580" stroke={ART.marking} strokeWidth={50} strokeDasharray="12 11" />
      <path d="M294 240V368" stroke={ART.marking} strokeWidth={8} />
      <g transform="translate(330 438) scale(1.35)">
        <TrafficLight state="green" />
      </g>
    </>
  ),
  vehicles: [
    {
      id: "red",
      ...RED_CAR,
      x: 450,
      y: 273,
      cruise: 140,
      speed: 200,
      blinker: "left",
      go: 0,
      still: 0.5,
      mark: "go",
      label: { ka: "წითელი", en: "Red", ru: "Красный" },
      caption: {
        ka: "წითელი რუხს საპირისპირო ზოლზე გაუსვლელად უსწრებს, შუქნიშანი კი მწვანეა.",
        en: "The red car passes the grey one without using the oncoming side, on a green light.",
        ru: "Красный обгоняет, не выезжая на встречную полосу, и светофор зелёный.",
      },
    },
    {
      id: "white",
      ...WHITE_CAR,
      x: 190,
      y: 273,
      cruise: 85,
      speed: 85,
      leaving: 170,
      forbidden: [[200, 451, 201], [620, 871, 273]],
      go: 1.6,
      still: 1.8,
      mark: "stop",
      label: { ka: "თეთრი", en: "White", ru: "Белый" },
      caption: {
        ka: "წითელი ამ დროს რუხს უსწრებს, ამიტომ თეთრს წითლის გასწრება ეკრძალება.",
        en: "The red car is overtaking at this moment, so the white one may not overtake it.",
        ru: "Красный сейчас сам обгоняет, поэтому белому обгонять его запрещено.",
      },
    },
    {
      id: "grey",
      ...GREY_CAR,
      x: 560,
      y: 339,
      traffic: true,
      cruise: 100,
      speed: 130,
      go: 1,
    },
  ],
});
