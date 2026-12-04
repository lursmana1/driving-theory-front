import { OnlySign } from "../art";
import { crossroad } from "../crossroad";
import { withWrongWay } from "../freeform";
import { WHITE_CAR } from "../vehicles";

/**
 * Ticket 1161, copied from its photo: give way and sign 4.1.4 "straight on or right" before the junction. The white car may
 * not turn back, so it drives straight on.
 */
export default withWrongWay(
  crossroad({
    lanes: [66, 80],
    scale: 0.7,
    arms: {
      n: { in: 2, out: 1, centre: "solid", crosswalk: true, stop: "teeth" },
      e: { centre: "solid", crosswalk: true },
      s: { in: 1, out: 2, centre: "solid", crosswalk: true, stop: "teeth", sign: "giveWay" },
      w: { centre: "solid" },
    },
    buildings: [[40, 0, 270, 84]],
    trees: [
      [700, 60, 30],
      [800, 60, 30],
      [900, 60, 30],
      [110, 470, 30],
      [230, 470, 30],
      [860, 460, 32],
    ],
    surface: <OnlySign x={603} y={492} way="upRight" />,
    vehicles: [
      {
        id: "white",
        ...WHITE_CAR,
        from: "s",
        to: "n",
        go: 3.2,
        mark: "stop",
        label: { ka: "მობრუნება", en: "U-turn", ru: "Разворот" },
        caption: {
          ka: "ნიშანი მარცხნივ მოხვევის ნებას არ გაძლევს, ამიტომ მობრუნებაც აკრძალულია.",
          en: "The sign doesn't let you turn left, so turning back is forbidden too.",
          ru: "Знак не разрешает поворот налево, поэтому и разворот запрещён.",
        },
      },
    ],
  }),
  "white",
  [130, [66, -180], 130],
);
