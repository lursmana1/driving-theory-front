import { ART } from "../art";
import { exitLane, INNER, OUTER, ring, roundabout } from "../roundabout";
import { GREY_CAR, WHITE_CAR } from "../vehicles";

/**
 * Ticket 88, copied from its photo: both cars leave the ring. A fenced heap narrows the exit, so the white car has to move into the grey
 * car's lane.
 */
export default roundabout({
  scale: 0.62,
  objects: (
    <g transform="translate(495 529) rotate(65)">
      <circle r={33} fill="#8d8578" />
      <circle cx={-3} cy={-3} r={23} fill="#a39b8d" />
      <circle cx={-5} cy={-4} r={11} fill="#b9b1a3" />
      <rect x={-50} y={-30} width={11} height={62} rx={2} fill="#a8703f" />
      <path d="M-44 -22V28" stroke={ART.roofEdge} strokeWidth={2} strokeDasharray="2 8" />
    </g>
  ),
  vehicles: [
    {
      id: "grey",
      ...GREY_CAR,
      lines: [ring(OUTER, 153), ring(OUTER, 115), exitLane("se", 24)],
      radii: [OUTER, 100],
      blinker: "right",
      numberRight: true,
      go: 0,
      label: { ka: "რუხი", en: "Grey", ru: "Серый" },
      caption: {
        ka: "რუხი თავის ზოლში მიდის, თეთრს კი ამ ზოლში გადასვლა უნდა.",
        en: "The grey car stays in its lane; the white one wants to move into it.",
        ru: "Серый едет в своей полосе, а белый хочет в неё перестроиться.",
      },
    },
    {
      id: "white",
      ...WHITE_CAR,
      lines: [ring(INNER, 144), ring(INNER, 105), exitLane("se", 24)],
      radii: [INNER, 80],
      blinker: "right",
      go: 2.4,
      label: { ka: "თეთრი", en: "White", ru: "Белый" },
      caption: {
        ka: "ზოლს თეთრი იცვლის, ამიტომ რუხს ატარებს და მერე გადადის.",
        en: "The white car is the one changing lanes, so it lets the grey one pass first.",
        ru: "Полосу меняет белый, поэтому он сначала пропускает серого.",
      },
    },
  ],
});
