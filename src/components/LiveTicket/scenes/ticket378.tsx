import { ART } from "../art";
import { drive, pathData } from "../motion";
import { roadway } from "../roadway";
import { MOTORCYCLE, RED_CAR } from "../vehicles";
import { DividedRoadTop, MotorwaySign } from "../yards";

/** Middle of the exit: beside our lanes, then away to the right. */
const EXIT = pathData(drive([-20, 328], 0, [450, [300, 28], 600]));
const exitEdge = (side: number) => pathData(drive([-20, 328 + side], 0, [450, [300 - side, 28], 600]));

/**
 * Ticket 378, copied from its photo: the red car has passed the motorway exit. It may not reverse to it and drives on.
 */
export default roadway({
  lane: 76,
  oncoming: 0,
  ours: 2,
  centreY: 142,
  country: true,
  scale: 0.64,
  trees: [
    [60, 500, 34],
    [290, 470, 36],
    [420, 500, 34],
    [560, 480, 32],
    [950, 400, 34],
  ],
  surface: (
    <>
      <DividedRoadTop y={142} />
      <path d={EXIT} fill="none" stroke="#a89c80" strokeWidth={112} />
      <rect x={-10} y={142} width={1026} height={152} fill={ART.road} />
      <path d={EXIT} fill="none" stroke={ART.road} strokeWidth={70} />
    </>
  ),
  markings: (
    <g fill="none">
      <path d="M0 148H1006" />
      <path d="M6 218H1006" strokeDasharray="30 22" />
      <path d="M0 294H440" strokeWidth={8} strokeDasharray="22 16" />
      <path d="M440 294L1006 288" />
      <path d={exitEdge(30)} />
      <path d="M440 294L560 318L690 384" />
      <path d="M500 296L530 310M545 296L590 330M590 295L655 364M640 294L672 372" strokeWidth={4} />
    </g>
  ),
  objects: (
    <>
      <g strokeWidth={14} transform="translate(720 318) rotate(80)">
        <path d="M0 4H70" stroke={ART.shadow} />
        <path d="M0 0H70" stroke={ART.white} />
        <path d="M0 0H70" stroke={ART.ink} strokeDasharray="14 14" />
      </g>
      <MotorwaySign x={170} y={442} />
    </>
  ),
  vehicles: [
    {
      id: "red",
      ...RED_CAR,
      x: 800,
      y: 256,
      cruise: 30,
      wrongMoves: [{ back: [335, [150, -18], [150, 18], 20] }, [180, 28], 230],
      go: 3,
      still: 0.6,
      mark: "stop",
      label: { ka: "უკუსვლა", en: "Reversing", ru: "Задний ход" },
      caption: {
        ka: "ავტომაგისტრალზე უკუსვლა აკრძალულია: თუ გასასვლელს გასცდი, გზა განაგრძე.",
        en: "Reversing on a motorway is forbidden: if you miss the exit, drive on.",
        ru: "На автомагистрали задний ход запрещён: если проехал съезд, двигайся дальше.",
      },
    },
    {
      id: "moto",
      ...MOTORCYCLE,
      x: 150,
      y: 180,
      traffic: true,
      cruise: 150,
      speed: 170,
      go: 1,
    },
  ],
});
