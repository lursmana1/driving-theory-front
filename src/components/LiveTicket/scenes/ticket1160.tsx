import { OnlySign } from "../art";
import { crossroad } from "../crossroad";
import { RED_CAR } from "../vehicles";

/**
 * Ticket 1160, copied from its photo: the junction of 1161 with two lanes on our side, and sign 4.1.5 "straight on or left"
 * under the give-way sign. The red car may turn back.
 */
export default crossroad({
  lanes: [60, 80],
  scale: 0.68,
  arms: {
    n: { in: 2, out: 2, centre: "solid", crosswalk: true, stop: "teeth" },
    e: { centre: "solid", crosswalk: true },
    s: { in: 2, out: 2, centre: "solid", dividers: "solid", crosswalk: true, stop: "teeth", sign: "giveWay" },
    w: { centre: "solid" },
  },
  buildings: [[40, 0, 270, 84]],
  trees: [
    [720, 60, 30],
    [820, 60, 30],
    [920, 60, 30],
    [110, 470, 30],
    [230, 470, 30],
    [860, 460, 32],
  ],
  surface: (
    <g transform="translate(657 492) scale(-1 1)">
      <OnlySign x={0} y={0} way="upRight" />
    </g>
  ),
  vehicles: [
    {
      id: "red",
      ...RED_CAR,
      from: "s",
      to: "s",
      toLane: 2,
      go: 1.8,
      mark: "go",
      label: { ka: "მობრუნება", en: "U-turn", ru: "Разворот" },
      caption: {
        ka: "ნიშანი მარცხნივ მოხვევის ნებას გაძლევს, ამიტომ მობრუნებაც შეგიძლია.",
        en: "The sign lets you turn left, so you may turn back too.",
        ru: "Знак разрешает поворот налево, поэтому можно и развернуться.",
      },
    },
  ],
});
