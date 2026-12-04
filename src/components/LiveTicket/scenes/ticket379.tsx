import { ART } from "../art";
import { roadway } from "../roadway";
import { CREAM_CAR, MOTORCYCLE, truck } from "../vehicles";
import { MotorwaySign } from "../yards";

const GAP = [440, 640] as const;

/** The strip between the carriageways: hedge and concrete wall. */
function Median({ from, to }: { from: number; to: number }) {
  return (
    <>
      <rect x={from} y={122} width={to - from} height={58} rx={10} fill={ART.kerb} />
      <rect x={from + 8} y={130} width={to - from - 16} height={42} rx={6} fill={ART.grass} />
      <path d={`M${from + 24} 151H${to - 20}`} stroke={ART.tree} strokeWidth={26} strokeLinecap="round" strokeDasharray="1 34" />
    </>
  );
}

/**
 * Ticket 379, copied from its photo: the car has passed the gap between the two halves of the motorway. It may not reverse to
 * it and drives on; the lorry and the motorcycle come behind.
 */
export default roadway({
  lane: 64,
  oncoming: 0,
  ours: 3,
  centreY: 188,
  country: true,
  scale: 0.6,
  trees: [
    [300, 500, 30],
    [430, 486, 34],
    [580, 504, 30],
    [730, 488, 34],
    [890, 500, 32],
  ],
  surface: (
    <>
      <rect x={-10} y={-10} width={1026} height={200} fill={ART.road} />
      <rect x={-10} y={380} width={1026} height={44} fill={ART.road} />
      <path d="M-10 438H1016" stroke={ART.white} strokeWidth={7} />
    </>
  ),
  markings: (
    <>
      <path d="M0 6H1006" strokeWidth={4} />
      <path d={`M0 112H${GAP[0]}M${GAP[1]} 112H1006M0 194H${GAP[0]}M${GAP[1]} 194H1006M0 380H1006`} />
      <path d="M6 56H1006M6 252H1006M6 316H1006" strokeDasharray="30 22" />
    </>
  ),
  objects: (
    <>
      <Median from={-30} to={GAP[0]} />
      <Median from={GAP[1]} to={1040} />
      <MotorwaySign x={150} y={494} />
    </>
  ),
  vehicles: [
    {
      id: "car",
      ...CREAM_CAR,
      x: 820,
      y: 222,
      cruise: 30,
      wrongMoves: [{ back: [310] }, [69, -180], 120],
      go: 3,
      still: 0.6,
      mark: "stop",
      label: { ka: "უკუსვლა", en: "Reversing", ru: "Задний ход" },
      caption: {
        ka: "ავტომაგისტრალზე აკრძალულია უკუსვლა და სავალი ნაწილების განივ შეერთებაზე გასვლა.",
        en: "On a motorway you may not reverse or use the gap between the carriageways.",
        ru: "На автомагистрали запрещены задний ход и выезд на разрыв между проезжими частями.",
      },
    },
    {
      id: "truck",
      ...truck({ cab: "#e3e8ed", bed: "#b9bfc5", inside: "#cfd4d9" }),
      x: 170,
      y: 222,
      traffic: true,
      follows: "car",
      go: 3,
    },
    {
      id: "moto",
      ...MOTORCYCLE,
      x: 380,
      y: 348,
      traffic: true,
      cruise: 60,
      speed: 180,
      go: 2,
    },
  ],
});
