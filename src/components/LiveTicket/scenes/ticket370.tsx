import { ART } from "../art";
import { YELLOW_TRACTOR } from "../farm";
import { treeRow } from "../placesC";
import { RoadWorksSign } from "../placesD";
import { PassEitherSideSign } from "../placesG";
import { roadway } from "../roadway";
import { CREAM_CAR } from "../vehicles";

const CAR = { ...CREAM_CAR, copyOf: "a", x: 120, y: 290, mark: "go" } as const;

/**
 * Ticket 370, copied from its photo: earth and a tractor in the middle of the road, and the sign in front of them points past them
 * on both sides. The same car shows both ways.
 */
export default roadway({
  lane: 80,
  oncoming: 1,
  ours: 1,
  centreY: 250,
  centre: "dashed",
  country: true,
  scale: 0.62,
  trees: [...treeRow(50), [430, 480, 24], [640, 500, 28], [900, 480, 26]],
  objects: (
    <>
      <g strokeWidth={16}>
        <path d="M0 372H1006" stroke={ART.white} />
        <path d="M0 372H1006" stroke={ART.ink} strokeDasharray="26 26" />
      </g>
      <g transform="translate(668 250) rotate(180)">
        {YELLOW_TRACTOR.art}
        <g data-beacon="0">
          <circle cx={-18} r={18} fill={ART.blinker} opacity={0.35} />
          <circle cx={-18} r={8} fill={ART.blinker} />
        </g>
      </g>
      <path d="M556 226Q584 212 606 226Q620 250 606 274Q582 288 556 274Q540 250 556 226Z" fill="#5d4a38" />
      <path d="M566 236Q586 226 598 240Q604 256 592 264Q572 270 562 258Z" fill="#7a6249" />
      <PassEitherSideSign x={522} y={250} />
      <RoadWorksSign x={300} y={452} />
    </>
  ),
  vehicles: [
    {
      id: "a",
      ...CAR,
      shifts: [
        [140, 476, 196],
        [730, 1066, 290],
      ],
      blinker: "left",
      go: 1.8,
      still: 3.6,
      label: { ka: "მარცხნიდან (A)", en: "On the left (A)", ru: "Слева (A)" },
      caption: {
        ka: "A: ნიშანი დაბრკოლების მარცხნიდან შემოვლის ნებას გრთავს.",
        en: "A: the sign lets you pass the obstacle on the left.",
        ru: "A: знак разрешает объехать препятствие слева.",
      },
    },
    {
      id: "b",
      ...CAR,
      shifts: [
        [300, 460, 305],
        [730, 890, 290],
      ],
      numberRight: true,
      go: 7.4,
      still: 9.4,
      label: { ka: "მარჯვნიდან (B)", en: "On the right (B)", ru: "Справа (B)" },
      caption: {
        ka: "B: მეორე ისარი მარჯვნივაა მიმართული: მარჯვნიდან შემოვლაც შეგიძლია.",
        en: "B: the other arrow points to the right: you may pass on the right too.",
        ru: "B: вторая стрелка направлена вправо: справа объехать тоже можно.",
      },
    },
  ],
});
