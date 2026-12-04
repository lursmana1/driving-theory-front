import { treeRow } from "../placesC";
import { Distance, SteepAscentSign } from "../roadside";
import { roadway } from "../roadway";
import { BLUE_CAR, WHITE_CAR } from "../vehicles";

/** Ticket 285, copied from its photo: a steep climb with two lanes on our side, 80 m before the crest. The blue car overtakes in the second one. */
export default roadway({
  lane: 78,
  centreY: 190,
  oncoming: 1,
  ours: 2,
  centre: "solid",
  country: true,
  scale: 0.68,
  hiddenFrom: 820,
  trees: [...treeRow(52), ...treeRow(490, 250)],
  objects: (
    <>
      <SteepAscentSign x={110} y={462} />
      <Distance from={170} to={820} y={412} text="80 m" />
    </>
  ),
  vehicles: [
    {
      id: "blue",
      ...BLUE_CAR,
      x: 100,
      y: 307,
      cruise: 90,
      speed: 240,
      shifts: [[110, 385, 229], [600, 875, 307]],
      blinker: "left",
      go: 0.3,
      mark: "go",
      label: { ka: "ლურჯი", en: "Blue", ru: "Синий" },
      caption: {
        ka: "ლურჯი საპირისპირო ზოლზე არ გადის, ამიტომ გასწრება ნებადართულია.",
        en: "The blue car doesn't enter the oncoming lane, so it may overtake.",
        ru: "Синий не выезжает на встречную полосу, поэтому обгон разрешён.",
      },
    },
    { id: "white", ...WHITE_CAR, x: 300, y: 307, traffic: true, cruise: 75, speed: 170, go: 3.1 },
  ],
});
