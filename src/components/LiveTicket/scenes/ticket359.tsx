import { LaneArrow, Shelter } from "../roadside";
import { roadway } from "../roadway";
import { GREY_CAR, MOTORCYCLE, WHITE_CAR } from "../vehicles";

/**
 * Ticket 359, copied from its photo: three lanes on our side of the double line. The motorcycle and the white car keep
 * their lanes; the grey car wants to cross from the left lane to the right one.
 */
export default roadway({
  lane: 74,
  oncoming: 3,
  ours: 3,
  centreY: 226,
  centre: "double",
  scale: 0.75,
  grass: [[500, 500, 506, 42]],
  trees: [
    [60, 492, 28],
    [210, 496, 26],
    [560, 494, 28],
    [700, 498, 26],
    [840, 494, 28],
    [965, 498, 26],
  ],
  objects: (
    <>
      <Shelter x={310} y={466} />
      <LaneArrow x={470} y={115} left />
      <LaneArrow x={470} y={189} left />
      <LaneArrow x={880} y={263} />
      <LaneArrow x={880} y={337} />
    </>
  ),
  vehicles: [
    {
      id: "moto",
      ...MOTORCYCLE,
      x: 130,
      y: 337,
      cruise: 150,
      speed: 215,
      go: 0,
      label: { ka: "მოტოციკლი და თეთრი", en: "Motorcycle and white", ru: "Мотоцикл и белый" },
      caption: {
        ka: "მოტოციკლი და თეთრი ზოლს არ იცვლიან, ამიტომ პირველები გადიან.",
        en: "The motorcycle and the white car keep their lanes, so they go first.",
        ru: "Мотоцикл и белый не меняют полосу, поэтому проезжают первыми.",
      },
    },
    {
      id: "white",
      ...WHITE_CAR,
      x: 190,
      y: 411,
      cruise: 150,
      speed: 215,
      numberRight: true,
      go: 0,
    },
    {
      id: "grey",
      ...GREY_CAR,
      x: 180,
      y: 263,
      cruise: 55,
      shifts: [[330, 820, 411]],
      speed: 180,
      blinker: "right",
      go: 2.6,
      label: { ka: "რუხი", en: "Grey", ru: "Серый" },
      caption: {
        ka: "რუხი ზოლს იცვლის, ამიტომ ჯერ ორივეს ატარებს და მერე გადადის.",
        en: "The grey car is changing lanes, so it lets both pass and then moves over.",
        ru: "Серый меняет полосу, поэтому сначала пропускает обоих, а потом перестраивается.",
      },
    },
  ],
});
