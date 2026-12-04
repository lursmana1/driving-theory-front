import { ART, TrafficLight } from "../art";
import { Crosswalk, SideRoad } from "../crossings";
import { treeRow } from "../placesC";
import { GiveWaySign } from "../roadside";
import { roadway } from "../roadway";
import { BLACK_CAR, BUS, WHITE_CAR } from "../vehicles";

/** Ticket 305, copied from its photo: the bus is on a junction with lights, and the white car could only pass it on the oncoming side. */
export default roadway({
  lane: 80,
  oncoming: 1,
  ours: 1,
  centreY: 271,
  scale: 0.66,
  grass: [[0, 0, 1006, 160], [0, 382, 1006, 160]],
  trees: [...treeRow(70, 0, 400), ...treeRow(70, 720), ...treeRow(485, 0, 280), ...treeRow(485, 720)],
  surface: (
    <>
      <SideRoad x={560} edge={191} width={160} up kerb />
      <SideRoad x={560} edge={351} width={160} kerb />
      <Crosswalk x={730} top={191} bottom={351} width={44} />
    </>
  ),
  markings: (
    <>
      <path d="M6 271H330M780 271H1006" strokeDasharray="30 22" />
      <path d="M330 271H424V347" fill="none" />
    </>
  ),
  objects: (
    <>
      <GiveWaySign x={405} y={430} />
      <g transform="translate(345 425) scale(1.3)">
        <TrafficLight state="green" />
      </g>
      <path d="M345 464V500" stroke={ART.kerb} strokeWidth={5} />
    </>
  ),
  vehicles: [
    {
      id: "white",
      ...WHITE_CAR,
      x: 250,
      y: 311,
      follows: "bus",
      forbidden: [[275, 575, 231], [690, 990, 311]],
      go: 0,
      still: 0.5,
      mark: "stop",
      label: { ka: "თეთრი", en: "White", ru: "Белый" },
      caption: {
        ka: "გზაჯვარედინზე საპირისპირო ზოლზე გასვლით გასწრება აკრძალულია.",
        en: "On a junction you may not overtake on the oncoming side.",
        ru: "На перекрёстке обгонять с выездом на встречную полосу запрещено.",
      },
    },
    { id: "bus", ...BUS, x: 480, y: 311, traffic: true, cruise: 60, speed: 170, go: 2.6 },
    { id: "black", ...BLACK_CAR, x: 900, y: 231, oncoming: true, traffic: true, cruise: 90, speed: 170, go: 1.5 },
  ],
});
