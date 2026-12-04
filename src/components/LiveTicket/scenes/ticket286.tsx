import { Guardrail, SteepAscentSign } from "../roadside";
import { roadway } from "../roadway";
import { RED_CAR, WHITE_CAR } from "../vehicles";

/**
 * Ticket 286, copied from its photo: a steep climb without a centre line. Nobody can see the road behind the crest
 * (hatched), so the red car may not overtake on the oncoming side.
 */
export default roadway({
  lane: 78,
  oncoming: 1,
  ours: 1,
  centreY: 246,
  country: true,
  scale: 0.68,
  hiddenFrom: 780,
  trees: [
    [50, 78, 32],
    [167, 44, 27],
    [282, 82, 33],
    [397, 40, 35],
    [522, 48, 35],
    [637, 58, 30],
    [763, 59, 35],
    [890, 57, 33],
    [260, 471, 34],
    [376, 459, 33],
    [487, 483, 39],
    [591, 499, 34],
    [716, 480, 32],
    [846, 459, 34],
  ],
  objects: (
    <>
      <Guardrail x={560} y={364} width={460} />
      <SteepAscentSign x={130} y={450} />
    </>
  ),
  vehicles: [
    {
      id: "red",
      ...RED_CAR,
      x: 220,
      y: 285,
      follows: "white",
      closing: 45,
      forbidden: [[225, 497, 207]],
      go: 0,
      still: 0.3,
      mark: "stop",
      label: { ka: "წითელი", en: "Red", ru: "Красный" },
      caption: {
        ka: "აღმართის იქით გზა არ ჩანს, ამიტომ საპირისპირო ზოლით გასწრება აკრძალულია.",
        en: "The road behind the crest is hidden, so you may not overtake on the oncoming side.",
        ru: "За подъёмом дороги не видно, поэтому обгон с выездом на встречную запрещён.",
      },
    },
    {
      id: "white",
      ...WHITE_CAR,
      x: 405,
      y: 285,
      traffic: true,
      cruise: 115,
      speed: 160,
      go: 3,
    },
  ],
});
