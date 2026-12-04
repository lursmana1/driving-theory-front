import { ART } from "../art";
import { LaneArrow } from "../roadside";
import { roadway } from "../roadway";
import { BLACK_CAR, RED_CAR } from "../vehicles";
import { Posts, SlipRoad } from "../yards";

/**
 * Ticket 24, copied from its photo (the cars drive to the left there): the black car comes off a side road into the
 * acceleration lane, the red one drives in the next lane.
 */
export default roadway({
  lane: 82,
  oncoming: 2,
  ours: 3,
  centreY: 120,
  centre: "double",
  scale: 0.8,
  grass: [[330, 420, 676, 122]],
  trees: [
    [60, 516, 24],
    [390, 480, 34],
    [480, 510, 38],
    [575, 465, 32],
    [670, 505, 38],
    [765, 470, 34],
    [860, 510, 38],
    [955, 465, 34],
  ],
  surface: <SlipRoad y={284} lane={82} drop={100} wedge={ART.pavement} />,
  markings: (
    <>
      <path d="M6 38H1006M6 202H1006M390 284H1006" strokeDasharray="30 22" />
      <path d="M0 284H380" />
    </>
  ),
  objects: (
    <>
      <LaneArrow x={640} y={161} />
      <LaneArrow x={640} y={243} />
      <LaneArrow x={430} y={325} />
      <Posts at={[[90, 298], [130, 299], [170, 300], [210, 300]]} />
    </>
  ),
  vehicles: [
    {
      id: "red",
      ...RED_CAR,
      x: 210,
      y: 243,
      cruise: 170,
      speed: 215,
      go: 0,
      label: { ka: "წითელი", en: "Red", ru: "Красный" },
      caption: {
        ka: "წითელი თავის ზოლში მოძრაობს, ამიტომ უპირატესობა მას აქვს.",
        en: "The red car is driving in its own lane, so it has priority.",
        ru: "Красный движется по своей полосе, поэтому преимущество у него.",
      },
    },
    {
      id: "black",
      ...BLACK_CAR,
      x: 66,
      y: 425,
      cruise: 75,
      shifts: [
        [70, 340, 325],
        [540, 810, 243],
      ],
      speed: 190,
      blinker: "left",
      go: 2.4,
      label: { ka: "შავი", en: "Black", ru: "Чёрный" },
      caption: {
        ka: "შავი გაქანების ზოლიდან გადადის, ამიტომ მეზობელ ზოლში მოძრავს უთმობს.",
        en: "The black car is leaving the acceleration lane, so it gives way to traffic in the next lane.",
        ru: "Чёрный уходит с полосы разгона, поэтому уступает тем, кто едет в соседней.",
      },
    },
  ],
});
