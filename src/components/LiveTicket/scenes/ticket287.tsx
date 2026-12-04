import { GREEN_VAN } from "../lorries";
import { Guardrail, SteepAscentSign } from "../roadside";
import { roadway } from "../roadway";
import { truck } from "../vehicles";

/**
 * Ticket 287, copied from its photo: the same steep climb as in 286, but with two lanes on our side. The green van
 * overtakes in the second one and never uses the oncoming side.
 */
export default roadway({
  lane: 78,
  centreY: 190,
  oncoming: 1,
  ours: 2,
  centre: "solid",
  country: true,
  scale: 0.68,
  hiddenFrom: 800,
  trees: [
    [50, 50, 35],
    [182, 52, 26],
    [293, 45, 36],
    [417, 57, 29],
    [525, 60, 31],
    [637, 59, 33],
    [767, 36, 34],
    [899, 59, 28],
    [260, 487, 35],
    [371, 473, 36],
    [493, 507, 34],
    [614, 480, 36],
    [745, 499, 30],
    [873, 478, 40],
  ],
  objects: (
    <>
      <Guardrail x={560} y={388} width={460} />
      <SteepAscentSign x={130} y={462} />
    </>
  ),
  vehicles: [
    {
      id: "green",
      ...GREEN_VAN,
      x: 90,
      y: 307,
      cruise: 85,
      speed: 240,
      shifts: [[95, 367, 229], [620, 892, 307]],
      blinker: "left",
      go: 0.3,
      mark: "go",
      label: { ka: "მწვანე", en: "Green", ru: "Зелёный" },
      caption: {
        ka: "მწვანე მეზობელი ზოლით უსწრებს და საპირისპიროზე არ გადის: ეს ნებადართულია.",
        en: "The green van uses its second lane, not the oncoming side, so it may overtake.",
        ru: "Зелёный обгоняет по соседней полосе, не выезжая на встречную: это разрешено.",
      },
    },
    {
      id: "truck",
      ...truck({ cab: "#3b4047", bed: "#5a5f66", inside: "#4b5056" }),
      x: 310,
      y: 307,
      traffic: true,
      cruise: 75,
      speed: 170,
      go: 3.1,
    },
  ],
});
