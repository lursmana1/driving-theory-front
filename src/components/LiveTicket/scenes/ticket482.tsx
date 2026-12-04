import { TramPart } from "../art";
import { Crosswalk } from "../crossings";
import { CrosswalkSign, TramStopSign } from "../placesD";
import { roadway } from "../roadway";
import { WHITE_CAR } from "../vehicles";

/** Ticket 482, copied from its photo: the tram stands at its stop in the middle of the road, but nobody gets on or off. */
export default roadway({
  lane: 104,
  oncoming: 1,
  ours: 1,
  centreY: 250,
  scale: 0.78,
  surface: (
    <>
      <path d="M0 110H1006M0 390H1006" stroke="#a5594a" strokeWidth={30} />
      <path d="M0 236H1006M0 264H1006" stroke="#a9b2bb" strokeWidth={3} />
    </>
  ),
  objects: (
    <>
      <Crosswalk x={430} top={146} bottom={354} width={56} />
      <g transform="translate(570 250) scale(0.78)">
        <g transform="translate(66 0)">
          <TramPart />
        </g>
        <g transform="translate(-66 0)">
          <TramPart back />
        </g>
      </g>
      <CrosswalkSign x={430} y={450} />
      <TramStopSign x={690} y={455} />
    </>
  ),
  grass: [
    [0, 0, 1006, 84],
    [0, 416, 1006, 126],
  ],
  trees: [
    [60, 40, 32],
    [190, 34, 30],
    [330, 42, 34],
    [480, 36, 30],
    [620, 42, 34],
    [770, 34, 30],
    [920, 42, 34],
    [90, 480, 34],
    [230, 490, 32],
    [350, 480, 28],
    [810, 480, 34],
    [940, 490, 32],
  ],
  vehicles: [
    {
      id: "white",
      ...WHITE_CAR,
      x: 170,
      y: 320,
      numberRight: true,
      speed: 125,
      go: 0,
      still: 2.6,
      mark: "go",
      label: { ka: "მსუბუქი", en: "Car", ru: "Легковой" },
      caption: {
        ka: "ტრამვაიში არავინ ადის და არც ჩამოდის: შეანელე და შეგიძლია გვერდი აუარო.",
        en: "Nobody is getting on or off the tram, so you may slow down and drive past it.",
        ru: "В трамвай никто не садится и не выходит, поэтому, снизив скорость, можно проехать мимо.",
      },
    },
  ],
});
