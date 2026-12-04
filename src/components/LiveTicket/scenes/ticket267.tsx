import { BLUE_TANKER } from "../lorries";
import { SteepAscentSign } from "../roadside";
import { roadway } from "../roadway";
import { RED_CAR, WHITE_CAR } from "../vehicles";

/**
 * Ticket 267, copied from its photo: a climb with a bend to the left, two lanes on our side and a solid centre line.
 * The white car overtakes in the second lane and never uses the oncoming side.
 */
export default roadway({
  lane: 76,
  centreY: 268,
  oncoming: 1,
  ours: 2,
  centre: "solid",
  country: true,
  scale: 0.68,
  bend: { x: 620, r: 270, sweep: -55 },
  hiddenFrom: 800,
  trees: [
    [50, 78, 31],
    [154, 55, 33],
    [265, 46, 41],
    [372, 81, 41],
    [504, 72, 31],
    [110, 134, 24],
    [236, 146, 23],
    [354, 139, 27],
    [480, 146, 22],
    [260, 499, 38],
    [381, 517, 31],
    [490, 497, 33],
    [603, 474, 33],
    [820, 435, 36],
    [939, 434, 31],
    [670, 62, 34],
  ],
  objects: (
    <>
      <SteepAscentSign x={120} y={486} />
    </>
  ),
  vehicles: [
    {
      id: "white",
      ...WHITE_CAR,
      x: 90,
      y: 382,
      cruise: 85,
      speed: 225,
      shifts: [[95, 360, 306]],
      blinker: "left",
      go: 0.3,
      mark: "go",
      label: { ka: "თეთრი", en: "White", ru: "Белый" },
      caption: {
        ka: "თეთრი მეზობელი ზოლით უსწრებს და საპირისპიროზე არ გადის: ეს ნებადართულია.",
        en: "The white car uses its second lane, not the oncoming side, so it may overtake.",
        ru: "Белый обгоняет по соседней полосе, не выезжая на встречную: это разрешено.",
      },
    },
    {
      id: "tanker",
      ...BLUE_TANKER,
      x: 310,
      y: 382,
      traffic: true,
      cruise: 80,
      speed: 170,
      go: 2.8,
    },
    {
      id: "red",
      ...RED_CAR,
      x: 600,
      y: 230,
      oncoming: true,
      traffic: true,
      cruise: 150,
      speed: 150,
      go: 0,
    },
  ],
});
