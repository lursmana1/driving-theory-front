import { OnlySign } from "../art";
import { crossroad, Sign } from "../crossroad";
import { CrosswalkSign } from "../placesD";
import { RED_CAR } from "../vehicles";

/**
 * Ticket 1156, copied from its photo: the fixed sign allows straight on and right, the temporary one on the road only straight on. We are in
 * the right lane. The same car shows both directions.
 */
export default crossroad({
  lanes: [66, 76],
  scale: 0.76,
  centreY: 200,
  arms: {
    n: { in: 2, out: 2, centre: "double", crosswalk: true },
    e: { crosswalk: true },
    s: { in: 2, out: 2, centre: "solid", dividers: "solidIn", crosswalk: true, stop: "line" },
  },
  buildings: [[780, 0, 226, 84]],
  trees: [
    [320, 60, 30],
    [320, 170, 30],
    [320, 280, 30],
    [320, 390, 30],
    [320, 500, 30],
    [690, 50, 28],
    [890, 400, 36],
  ],
  objects: (
    <g transform="translate(503 336) scale(1.4)">
      <OnlySign x={0} y={0} way="up" stand />
    </g>
  ),
  surface: (
    <>
      <g transform="translate(752 352) scale(1.3)">
        <Sign type="main" x={0} y={0} />
      </g>
      <g transform="translate(752 420) scale(1.4)">
        <OnlySign x={0} y={0} way="upRight" />
      </g>
      <g transform="translate(752 492) scale(1.2)">
        <CrosswalkSign x={0} y={0} />
      </g>
    </>
  ),
  vehicles: [
    {
      id: "straight",
      ...RED_CAR,
      copyOf: "straight",
      from: "s",
      to: "n",
      lane: 2,
      toLane: 2,
      numberRight: true,
      go: 1.8,
      mark: "go",
      label: { ka: "პირდაპირ", en: "Straight on", ru: "Прямо" },
      caption: {
        ka: "გზაზე დროებითი ნიშანი დგას: ის მხოლოდ პირდაპირ მოძრაობის ნებას გრთავს.",
        en: "There is a temporary sign on the road: it only lets you go straight on.",
        ru: "На дороге стоит временный знак: он разрешает движение только прямо.",
      },
    },
    {
      id: "right",
      ...RED_CAR,
      copyOf: "straight",
      from: "s",
      to: "e",
      lane: 2,
      numberRight: true,
      stays: true,
      go: 5.2,
      mark: "stop",
      label: { ka: "მარჯვნივ", en: "Right", ru: "Направо" },
      caption: {
        ka: "მუდმივი ნიშანი მარჯვნივაც გიშვებს, მაგრამ დროებითი ნიშანი უნდა შეასრულო.",
        en: "The fixed sign allows a right turn too, but you must follow the temporary one.",
        ru: "Постоянный знак разрешает и направо, но выполнять нужно требования временного.",
      },
    },
  ],
});
