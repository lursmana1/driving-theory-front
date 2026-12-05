import { ART, Car } from "../art";
import { Crosswalk } from "../crossings";
import { MAN_DARK, MAN_WHITE } from "../people";
import { CrosswalkSign } from "../placesD";
import { WHITE_VAN } from "../placesH";
import { roadway } from "../roadway";

const COBBLES = "#6d7681";

/**
 * Ticket 288, copied from its photo: one lane to the left and two to the right of a double line, cobbles at both edges, rough strips
 * before the crosswalk. The green car comes to it, people step onto it from the left; the white minibus wants to overtake.
 */
export default roadway({
  lane: 72,
  oncoming: 1,
  ours: 2,
  centreY: 206,
  scale: 0.62,
  surface: (
    <>
      <path d="M-10 114H1016M-10 370H1016" stroke={ART.kerb} strokeWidth={54} />
      <path d="M-10 114H1016M-10 370H1016" stroke={COBBLES} strokeWidth={40} />
      <path d="M190 242H570" stroke={ART.marking} strokeWidth={212} strokeDasharray="6 9" opacity={0.2} />
      <path d="M700 94V390" stroke="#a5594a" strokeWidth={56} opacity={0.7} />
      <path d="M700 138V346" stroke={ART.road} strokeWidth={58} />
      <Crosswalk x={700} top={92} bottom={392} width={56} />
    </>
  ),
  markings: (
    <>
      <path d="M0 138H664M736 138H1006M0 346H664M736 346H1006" strokeWidth={3} />
      <path d="M0 201H664M0 211H664M736 201H1006M736 211H1006" strokeWidth={4} />
      <path d="M6 278H180M736 278H1006" strokeDasharray="30 22" />
      <path d="M190 278H664" />
      <path d="M576 138V346" strokeWidth={3} />
    </>
  ),
  objects: <CrosswalkSign x={782} y={440} />,
  trees: [
    [80, 460, 26],
    [220, 460, 26],
    [360, 460, 26],
    [500, 460, 26],
    [860, 460, 26],
    [80, 44, 24],
    [250, 44, 24],
    [420, 44, 24],
    [860, 44, 24],
  ],
  vehicles: [
    {
      id: "white",
      ...WHITE_VAN,
      x: 160,
      y: 312,
      follows: "green",
      forbidden: [[170, 440, 242]],
      blinker: "left",
      go: 0,
      still: 3,
      mark: "stop",
      label: { ka: "თეთრი", en: "White", ru: "Белый" },
      caption: {
        ka: "გადასასვლელზე ქვეითები არიან: იქ გასწრება აკრძალულია, თეთრი უკან ჩერდება.",
        en: "There are people on the crosswalk: overtaking there is forbidden, so white stops behind.",
        ru: "На переходе пешеходы: обгон там запрещён, поэтому белый останавливается сзади.",
      },
    },
    {
      id: "green",
      art: <Car body="#4d6b3c" roof="#3e5830" />,
      size: [124, 52],
      x: 320,
      y: 312,
      traffic: true,
      cruise: 90,
      speed: 130,
      pause: { x: 606, until: 6.8 },
      go: 0.3,
    },
    { id: "man", ...MAN_DARK, x: 714, y: 124, to: 428, across: true, onFoot: true, traffic: true },
    { id: "man2", ...MAN_WHITE, x: 682, y: 100, to: 428, across: true, onFoot: true, traffic: true },
  ],
});
