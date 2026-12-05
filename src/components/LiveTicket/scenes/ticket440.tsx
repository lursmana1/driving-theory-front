import { KeeperHouse, LevelCrossing, RailSignal, stopped } from "../crossings";
import { BLUE_TANKER } from "../lorries";
import { treeRow } from "../placesC";
import { StopBox } from "../roadside";
import { roadway } from "../roadway";
import { RED_CAR, truck, VAN, WHITE_CAR } from "../vehicles";

const standing = { parked: true, stays: true, traffic: true, go: 0 } as const;

/** Ticket 440, copied from its photo: the lamp flashes yellow, but there is a jam right behind the level crossing and no room for the red car. */
export default stopped(
  roadway({
    lane: 76,
    oncoming: 1,
    ours: 1,
    centreY: 246,
    country: true,
    scale: 0.66,
    markings: (
      <>
        <path d="M6 246H470M700 246H1006" strokeDasharray="30 22" />
        <path d="M0 176H1006M0 316H1006" />
      </>
    ),
    trees: [...treeRow(54, 0, 480), [60, 470, 38], [210, 490, 32], [740, 470, 40], [900, 490, 34]],
    objects: (
      <>
        <LevelCrossing tracks={[560, 634]} top={170} bottom={322} />
        <KeeperHouse x={720} y={30} roof="#3f7357" edge="#2d5540" />
        <StopBox x={622} y={284} width={92} height={46} />
        <RailSignal x={450} y={428} tracks={2} yellow />
      </>
    ),
    vehicles: [
      {
        id: "red",
        ...RED_CAR,
        x: 130,
        y: 284,
        speed: 140,
        haltsAt: 390,
        go: 0,
        still: 4.2,
        mark: "stop",
        label: { ka: "წითელი", en: "Red", ru: "Красный" },
        caption: {
          ka: "წინ საცობია: წითელს რელსებზე გაჩერება მოუწევდა, ამიტომ შესვლის უფლება არ აქვს.",
          en: "Jam ahead: the red car would have to stop on the rails, so it may not enter.",
          ru: "Впереди затор: красному пришлось бы встать на рельсах, поэтому въезжать нельзя.",
        },
      },
      { id: "van", ...VAN, x: 744, y: 284, ...standing },
      { id: "lorry", ...truck({ cab: "#d9dee3", bed: "#a4acb5", inside: "#8d96a0", box: true }), x: 888, y: 284, ...standing },
      { id: "tanker", ...BLUE_TANKER, x: 766, y: 208, oncoming: true, ...standing },
      { id: "white", ...WHITE_CAR, x: 904, y: 208, oncoming: true, ...standing },
    ],
  }),
  "red",
  600,
);
