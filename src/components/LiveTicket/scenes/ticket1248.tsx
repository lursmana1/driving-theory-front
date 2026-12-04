import { roadway } from "../roadway";
import { SIDECAR, WHITE_CAR } from "../vehicles";

/**
 * Ticket 1248, copied from its photo: marking 1.11 in the middle, its solid line on the motorcycle's side and the dashed
 * one on the white car's.
 */
export default roadway({
  lane: 110,
  oncoming: 1,
  ours: 1,
  centreY: 246,
  scale: 0.68,
  trees: [
    [40, 60, 36],
    [160, 50, 32],
    [285, 64, 36],
    [420, 48, 34],
    [550, 62, 32],
    [690, 50, 36],
    [830, 62, 34],
    [960, 48, 34],
    [90, 440, 30],
    [250, 440, 32],
    [410, 440, 30],
    [570, 440, 32],
    [730, 440, 30],
    [890, 440, 32],
  ],
  markings: (
    <>
      <path d="M0 240H1006" />
      <path d="M6 252H1006" strokeDasharray="30 22" />
    </>
  ),
  vehicles: [
    {
      id: "moto",
      ...SIDECAR,
      x: 740,
      y: 191,
      oncoming: true,
      wrongMoves: [30, [55, -180], 70],
      go: 2.4,
      still: 1.6,
      mark: "stop",
      label: { ka: "მოტოციკლი", en: "Motorcycle", ru: "Мотоцикл" },
      caption: {
        ka: "მოტოციკლის მხარეს უწყვეტი ხაზია, ამიტომ მას მობრუნება ეკრძალება.",
        en: "The line on the motorcycle's side is solid, so it may not turn back.",
        ru: "Со стороны мотоцикла линия сплошная, поэтому разворачиваться ему запрещено.",
      },
    },
    {
      id: "white",
      ...WHITE_CAR,
      x: 250,
      y: 301,
      moves: [30, [55, -180]],
      speed: 110,
      blinker: "left",
      go: 6.2,
      mark: "go",
      label: { ka: "თეთრი", en: "White", ru: "Белый" },
      caption: {
        ka: "თეთრის მხარეს ხაზი წყვეტილია, ამიტომ თეთრს მობრუნება შეუძლია.",
        en: "The line on the white car's side is dashed, so it may turn back.",
        ru: "Со стороны белого линия прерывистая, поэтому ему можно развернуться.",
      },
    },
  ],
});
