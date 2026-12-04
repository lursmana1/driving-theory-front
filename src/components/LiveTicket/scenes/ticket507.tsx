import { ART } from "../art";
import { CyclePathSign } from "../placesD";
import { Person } from "../roadside";
import { roadway } from "../roadway";
import { BICYCLE, MOTORCYCLE } from "../vehicles";

/** Ticket 507, copied from its photo: road, cycle path, pavement and park side by side. The moped is on the pavement. */
export default roadway({
  lane: 62,
  oncoming: 1,
  ours: 1,
  centreY: 50,
  scale: 1.2,
  grass: [[0, 428, 1006, 114]],
  surface: (
    <>
      <rect x={0} y={118} width={1006} height={114} fill="#a5594a" />
      <path d="M0 175H1006" stroke={ART.marking} strokeWidth={4} strokeDasharray="22 18" />
      <path d="M0 234H1006M0 426H1006" stroke={ART.kerb} strokeWidth={5} />
      <path d="M0 298H1006M0 362H1006" stroke="#7f8994" strokeWidth={2} />
      <path d="M0 330H1006" stroke="#7f8994" strokeWidth={188} strokeDasharray="2 82" />
      <g fill="#6b5a44">
        <rect x={480} y={240} width={84} height={72} />
        <rect x={880} y={240} width={84} height={72} />
      </g>
    </>
  ),
  objects: (
    <>
      <CyclePathSign x={425} y={274} />
      <g transform="translate(650 322) scale(1.3)">
        <Person x={0} y={0} shirt="#f2f4f6" />
      </g>
      <g transform="translate(850 340) scale(1.3)">
        <Person x={0} y={0} shirt="#2b2f36" />
      </g>
    </>
  ),
  trees: [
    [522, 276, 42],
    [922, 276, 42],
    [120, 494, 34],
    [330, 500, 36],
    [640, 496, 34],
    [840, 500, 36],
  ],
  vehicles: [
    {
      id: "bicycle",
      ...BICYCLE,
      x: 210,
      y: 204,
      speed: 130,
      leaving: 130,
      go: 0,
      mark: "go",
      label: { ka: "ველოსიპედი", en: "Bicycle", ru: "Велосипед" },
      caption: {
        ka: "ველოსიპედისტი ველობილიკზე მოძრაობს, ზუსტად იქ, სადაც უნდა იყოს.",
        en: "The cyclist is on the cycle path, exactly where he should be.",
        ru: "Велосипедист едет по велодорожке, именно там, где и должен.",
      },
    },
    {
      id: "moped",
      ...MOTORCYCLE,
      x: 240,
      y: 385,
      stays: true,
      go: 4,
      mark: "stop",
      label: { ka: "მოპედი", en: "Moped", ru: "Мопед" },
      caption: {
        ka: "მოპედით ტროტუარზე მოძრაობა აკრძალულია.",
        en: "Riding a moped on the pavement is forbidden.",
        ru: "Ездить на мопеде по тротуару запрещено.",
      },
    },
  ],
});
