import { crossroad } from "../crossroad";
import { BLUE_CAR } from "../vehicles";

/** Ticket 158, copied from its photo: green light, and the blue car turns back from the left lane. */
export default crossroad({
  lanes: [78, 84],
  centreY: 235,
  scale: 0.72,
  arms: {
    n: { in: 2, out: 2, centre: "solid", crosswalk: true },
    e: { centre: "solid" },
    s: { in: 2, out: 2, centre: "solid", dividers: "solid", crosswalk: true, stop: "line", light: "green" },
    w: { centre: "solid", crosswalk: true },
  },
  trees: [[70, 70, 30], [190, 55, 26], [800, 60, 30], [930, 80, 26], [80, 450, 32], [220, 470, 26], [860, 460, 32]],
  vehicles: [
    {
      id: "blue",
      ...BLUE_CAR,
      from: "s",
      to: "s",
      go: 1.8,
      mark: "go",
      label: { ka: "მობრუნება", en: "Turning back", ru: "Разворот" },
      caption: {
        ka: "შუქნიშანი მწვანეა, ლურჯი კი განაპირა მარცხენა ზოლშია: მობრუნება ნებადართულია.",
        en: "The light is green and the blue car is in the far left lane, so it may turn back.",
        ru: "Горит зелёный, а синий стоит в крайней левой полосе: разворот разрешён.",
      },
    },
  ],
});
