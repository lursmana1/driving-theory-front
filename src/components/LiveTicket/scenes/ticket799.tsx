import { ART } from "../art";
import { crossroad } from "../crossroad";
import { withWrongWay } from "../freeform";
import { GREEN_CAR, RED_CAR } from "../vehicles";

/** Sign 5.15.2: where you may go from this lane. */
function LaneSign({ x, y, d }: { x: number; y: number; d: string }) {
  return (
    <g transform={`translate(${x} ${y})`} fill="none" stroke={ART.white}>
      <rect x={-27} y={-30} width={54} height={60} rx={4} fill="#1f5fc0" strokeWidth={2.5} />
      <path d={d} strokeWidth={6} />
    </g>
  );
}

/**
 * Ticket 799, copied from its photo: green light, main road, and a sign for each lane: the left one straight on or left, the
 * right one only straight on. Both cars want to turn back.
 */
export default withWrongWay(
  crossroad({
    lanes: [62, 62],
    scale: 0.68,
    arms: {
      n: { in: 2, out: 2, centre: "double", crosswalk: true },
      e: { centre: "solid", crosswalk: true },
      s: { in: 2, out: 2, centre: "solid", crosswalk: true, stop: "line", light: "green", sign: "main" },
      w: { centre: "solid" },
    },
    buildings: [[720, 0, 286, 84]],
    trees: [
      [60, 60, 30],
      [170, 60, 30],
      [280, 60, 30],
      [670, 60, 26],
      [80, 470, 30],
      [200, 470, 30],
      [320, 470, 30],
      [900, 470, 30],
    ],
    surface: (
      <>
        <LaneSign x={716} y={430} d="M8 20V-16M0 -9L8 -18L16 -9M8 4H-16M-9 -4L-18 4L-9 12" />
        <LaneSign x={780} y={430} d="M0 20V-16M-8 -9L0 -18L8 -9" />
      </>
    ),
    vehicles: [
      {
        id: "red",
        ...RED_CAR,
        from: "s",
        to: "s",
        go: 1.8,
        mark: "go",
        label: { ka: "წითელი", en: "Red", ru: "Красный" },
        caption: {
          ka: "მარცხენა ზოლიდან მარცხნივ მოხვევა ნებადართულია, ამიტომ წითელს მობრუნებაც შეუძლია.",
          en: "Turning left is allowed from the left lane, so the red car may also turn back.",
          ru: "Из левой полосы можно повернуть налево, поэтому красному можно и развернуться.",
        },
      },
      {
        id: "green",
        ...GREEN_CAR,
        from: "s",
        to: "n",
        lane: 2,
        numberRight: true,
        go: 8,
        mark: "stop",
        label: { ka: "მწვანე", en: "Green", ru: "Зелёный" },
        caption: {
          ka: "მწვანის ზოლიდან ნიშანი მხოლოდ პირდაპირ მოძრაობის ნებას რთავს.",
          en: "From the green car's lane the sign only allows driving straight on.",
          ru: "Из полосы зелёного знак разрешает движение только прямо.",
        },
      },
    ],
  }),
  "green",
  [130, [93, -180], 130],
);
