import { ART, TramPart } from "../art";
import { Crosswalk } from "../crossings";
import { MAN_DARK, MAN_WHITE } from "../people";
import { CrosswalkSign, TramStopSign } from "../placesD";
import { boarding } from "../placesH";
import { roadway } from "../roadway";
import { GREEN_CAR } from "../vehicles";

/** Ticket 483, copied from its photo: the place of ticket 482, but now the door is open and people walk to the tram. */
const scene = roadway({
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
      id: "green",
      ...GREEN_CAR,
      x: 130,
      y: 320,
      forbidden: [],
      speed: 125,
      pause: { x: 340, until: 5.2 },
      go: 0,
      still: 2.4,
      mark: "stop",
      label: { ka: "მსუბუქი", en: "Car", ru: "Легковой" },
      caption: {
        ka: "მგზავრები ტრამვაიში ადიან: გაჩერდი და გზა მხოლოდ მათი ასვლის შემდეგ განაგრძე.",
        en: "People are getting on the tram: stop, and go on only when they are in.",
        ru: "Пассажиры садятся в трамвай: остановись и продолжай движение только после посадки.",
      },
    },
    { id: "man", ...MAN_DARK, x: 500, y: 396, to: 254, across: true, onFoot: true, traffic: true },
    { id: "man2", ...MAN_WHITE, x: 534, y: 432, to: 254, across: true, onFoot: true, traffic: true },
    {
      id: "tram",
      art: (
        <>
          <g transform="translate(66 0)">
            <TramPart />
          </g>
          <g transform="translate(-66 0)">
            <TramPart back />
          </g>
          {/* the open door */}
          <path d="M-82 30H-38" stroke={ART.ink} strokeWidth={9} />
          <path d="M-84 30V46M-36 30V46" stroke={ART.kerb} strokeWidth={5} />
        </>
      ),
      size: [264, 64],
      x: 570,
      y: 250,
      parked: true,
      stays: true,
      traffic: true,
      go: 0,
    },
  ],
});

export default boarding(scene, "tram", ["man", "man2"]);
