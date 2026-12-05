import { OnlySign } from "../art";
import { crossroad } from "../crossroad";
import { BEIGE_CAR } from "../placesF";

/** Ticket 64, copied from its photo: the round blue sign "right only" on our corner. The same car shows the directions. */
export default crossroad({
  lanes: [88, 84],
  scale: 0.8,
  centreY: 240,
  arms: {
    n: { centre: "dashed" },
    e: { centre: "solid" },
    s: { centre: "solid" },
    w: { centre: "solid" },
  },
  grass: [
    [0, 0, 380, 120],
    [626, 0, 380, 120],
  ],
  trees: [
    [60, 70, 32],
    [170, 50, 28],
    [280, 80, 30],
    [730, 70, 30],
    [840, 50, 28],
    [950, 80, 32],
    [330, 420, 38],
    [90, 460, 32],
    [910, 450, 34],
  ],
  surface: (
    <g transform="translate(718 400) scale(1.7)">
      <OnlySign x={0} y={0} way="right" />
    </g>
  ),
  vehicles: [
    {
      id: "right",
      ...BEIGE_CAR,
      copyOf: "right",
      from: "s",
      to: "e",
      go: 1.8,
      mark: "go",
      label: { ka: "მარჯვნივ (D)", en: "Right (D)", ru: "Направо (D)" },
      caption: {
        ka: "D: ნიშანი მხოლოდ ისრის მიმართულებით, ანუ მარჯვნივ მოძრაობის ნებას გრთავს.",
        en: "D: the sign only lets you go where the arrow points, that is, to the right.",
        ru: "D: знак разрешает движение только по стрелке, то есть направо.",
      },
    },
    {
      id: "straight",
      ...BEIGE_CAR,
      copyOf: "right",
      from: "s",
      to: "n",
      numberRight: true,
      stays: true,
      go: 5.4,
      mark: "stop",
      label: { ka: "სხვა მხარეს (A, B, C)", en: "Other ways (A, B, C)", ru: "В другие стороны (A, B, C)" },
      caption: {
        ka: "პირდაპირ, მარცხნივ და უკან ისარი არ არის, ამიტომ A, B და C აკრძალულია.",
        en: "No arrow points straight on, left or back, so A, B and C are forbidden.",
        ru: "Стрелок прямо, налево и назад нет, поэтому A, B и C запрещены.",
      },
    },
    { id: "left", ...BEIGE_CAR, copyOf: "right", from: "s", to: "w", numberRight: true, stays: true, go: 5.4 },
    { id: "back", ...BEIGE_CAR, copyOf: "right", from: "s", to: "s", numberRight: true, stays: true, go: 5.4 },
  ],
});
