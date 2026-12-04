import { ART } from "../art";
import { roadway } from "../roadway";
import { WHITE_CAR } from "../vehicles";

/**
 * Ticket 374, copied from its photo: a stone bridge over the road ahead and a dashed centre line. A turns back before the
 * bridge, B under it. The same car shows both ways.
 */
export default roadway({
  lane: 96,
  oncoming: 1,
  ours: 1,
  centreY: 246,
  centre: "dashed",
  scale: 0.68,
  trees: [
    [40, 70, 40],
    [140, 66, 38],
    [245, 72, 42],
    [350, 64, 38],
    [455, 72, 42],
    [555, 64, 36],
    [850, 68, 40],
    [960, 66, 40],
    [60, 452, 38],
    [180, 448, 36],
    [300, 454, 40],
    [420, 448, 36],
    [540, 452, 38],
    [850, 450, 40],
    [960, 452, 38],
  ],
  objects: (
    <g>
      <rect x={628} y={-10} width={160} height={570} fill={ART.shadow} />
      <rect x={640} y={-10} width={130} height={570} fill="#7b7064" />
      <path
        d="M640 40H770M640 96H770M640 152H770M640 208H770M640 264H770M640 320H770M640 376H770M640 432H770M640 488H770"
        stroke="#6b6156"
        strokeWidth={3}
      />
      <path d="M646 -10V560M764 -10V560" stroke="#a3978a" strokeWidth={12} />
    </g>
  ),
  vehicles: [
    {
      id: "a",
      ...WHITE_CAR,
      copyOf: "a",
      x: 230,
      y: 294,
      moves: [40, [48, -180]],
      speed: 110,
      blinker: "left",
      go: 1.8,
      mark: "go",
      label: { ka: "ხიდამდე (A)", en: "Before the bridge (A)", ru: "До моста (A)" },
      caption: {
        ka: "A: ხიდამდე მობრუნება შეგიძლია, რადგან შუა ხაზი წყვეტილია.",
        en: "A: before the bridge you may turn back, because the centre line is dashed.",
        ru: "A: до моста развернуться можно, потому что осевая линия прерывистая.",
      },
    },
    {
      id: "b",
      ...WHITE_CAR,
      copyOf: "a",
      x: 230,
      y: 294,
      stays: true,
      wrongMoves: [425, [48, -180], 60],
      numberRight: true,
      go: 5.8,
      mark: "stop",
      label: { ka: "ხიდის ქვეშ (B)", en: "Under the bridge (B)", ru: "Под мостом (B)" },
      caption: {
        ka: "B: ხიდის ქვეშ მობრუნება ისევე აკრძალულია, როგორც ხიდზე.",
        en: "B: turning back under a bridge is forbidden, just like on a bridge.",
        ru: "B: под мостом разворот запрещён, как и на мосту.",
      },
    },
  ],
});
