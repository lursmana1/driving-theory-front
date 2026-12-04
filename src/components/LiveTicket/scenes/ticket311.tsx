import { RightBendSign, SteepAscentSign } from "../roadside";
import { roadway } from "../roadway";
import { BLUE_CAR, truck } from "../vehicles";

/**
 * Ticket 311, copied from its photo: a bend to the right that hides the road, two lanes on our side and a solid
 * centre line. The blue car crosses only the dashed line, so it may overtake.
 */
export default roadway({
  lane: 74,
  centreY: 170,
  oncoming: 1,
  ours: 2,
  centre: "solid",
  country: true,
  scale: 0.68,
  bend: { x: 600, r: 330, sweep: 50 },
  hiddenFrom: 790,
  trees: [
    [50, 34, 28],
    [155, 39, 32],
    [275, 36, 31],
    [396, 33, 22],
    [502, 42, 32],
    [880, 60, 31],
    [380, 493, 39],
    [488, 493, 42],
    [470, 382, 35],
    [650, 425, 38],
    [700, 500, 36],
  ],
  objects: (
    <>
      <SteepAscentSign x={120} y={424} percent={10} />
      <RightBendSign x={260} y={424} />
    </>
  ),
  vehicles: [
    {
      id: "blue",
      ...BLUE_CAR,
      x: 90,
      y: 281,
      cruise: 85,
      speed: 225,
      shifts: [[95, 355, 207]],
      blinker: "left",
      go: 0.3,
      mark: "go",
      label: { ka: "მსუბუქი", en: "Car", ru: "Легковой" },
      caption: {
        ka: "მსუბუქი მხოლოდ წყვეტილ ხაზს კვეთს და საპირისპირო ზოლზე არ გადის.",
        en: "The car crosses only the dashed line and stays off the oncoming side.",
        ru: "Легковой пересекает только прерывистую линию и не выезжает на встречную.",
      },
    },
    {
      id: "truck",
      ...truck({ cab: "#2b2f36", bed: "#5a5f66", inside: "#4b5056" }),
      x: 310,
      y: 281,
      traffic: true,
      cruise: 80,
      speed: 170,
      go: 2.8,
    },
  ],
});
