import { Person, StopBox } from "../roadside";
import { roadway } from "../roadway";
import { MOTORCYCLE, WHITE_CAR } from "../vehicles";

const RIVER = "#4f86a3";

/**
 * Ticket 373, copied from its photo: a bridge with three lanes each way. The motorcycle wants to turn back on it and the
 * car wants to reverse to the people on the pavement; both drive on.
 */
export default roadway({
  lane: 52,
  oncoming: 3,
  ours: 3,
  centreY: 250,
  centre: "dashed",
  scale: 0.58,
  objects: (
    <>
      {[-10, 446].map((y) => (
        <g key={y}>
          <rect x={-10} y={y} width={1026} height={64} fill={RIVER} />
          <path
            d={`M40 ${y + 26}q20 -10 40 0t40 0M330 ${y + 40}q20 -10 40 0t40 0M600 ${y + 24}q20 -10 40 0t40 0M860 ${y + 40}q20 -10 40 0t40 0`}
            fill="none"
            stroke="#86b3c9"
            strokeWidth={3}
          />
        </g>
      ))}
      <rect x={-10} y={505} width={1026} height={50} fill={RIVER} />
      {[54, 446].map((y) => (
        <g key={y} stroke="#d5dbe1">
          <path d={`M0 ${y}H1006`} strokeWidth={6} />
          <path d={`M0 ${y}H1006`} strokeWidth={14} strokeDasharray="6 34" />
        </g>
      ))}
      <StopBox x={650} y={380} width={84} height={42} />
      <StopBox x={560} y={380} width={42} height={42} />
      <Person x={640} y={426} shirt="#2b2f36" />
      <Person x={604} y={426} shirt="#3d4450" />
    </>
  ),
  vehicles: [
    {
      id: "moto",
      ...MOTORCYCLE,
      x: 500,
      y: 224,
      oncoming: true,
      wrongMoves: [40, [78, -180], 40],
      go: 2.4,
      still: 1.6,
      mark: "stop",
      label: { ka: "მოტოციკლი", en: "Motorcycle", ru: "Мотоцикл" },
      caption: {
        ka: "ხიდზე მობრუნება აკრძალულია, ამიტომ მოტოციკლი პირდაპირ აგრძელებს გზას.",
        en: "Turning back on a bridge is forbidden, so the motorcycle goes straight on.",
        ru: "На мосту разворот запрещён, поэтому мотоцикл едет дальше прямо.",
      },
    },
    {
      id: "car",
      ...WHITE_CAR,
      x: 850,
      y: 380,
      wrongMoves: [{ back: [290] }],
      shownFrom: 4.6,
      go: 7,
      still: 5.6,
      mark: "stop",
      label: { ka: "ავტომობილი", en: "Car", ru: "Автомобиль" },
      caption: {
        ka: "ხიდზე უკუსვლაც აკრძალულია, თუნდაც მგზავრების ჩასასმელად.",
        en: "Reversing on a bridge is forbidden too, even to pick up passengers.",
        ru: "Задний ход на мосту тоже запрещён, даже чтобы посадить пассажиров.",
      },
    },
  ],
});
