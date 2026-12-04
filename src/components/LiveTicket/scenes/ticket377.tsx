import { ART } from "../art";
import { KeeperHouse, LevelCrossing, RailCross } from "../crossings";
import { RED_MIXER, treeRow, uTurn, withRedRoute } from "../placesC";
import { roadway } from "../roadway";
import { WHITE_CAR } from "../vehicles";

/** Ticket 377, copied from its photo: a level crossing with a flashing yellow lamp. The white car wants to turn back on it. */
export default withRedRoute(
  roadway({
    lane: 68,
    oncoming: 2,
    ours: 2,
    centreY: 256,
    centre: "double",
    country: true,
    scale: 0.64,
    trees: [...treeRow(46, 0, 380), ...treeRow(50, 800), ...treeRow(475, 0, 420), ...treeRow(475, 800)],
    objects: (
      <>
        <LevelCrossing tracks={[650, 724]} top={120} bottom={392} />
        <KeeperHouse x={440} y={4} />
        <RailCross x={545} y={462} lamps />
        <circle cx={527} cy={424} r={19} fill={ART.blinker} opacity={0.35} />
        <circle cx={527} cy={424} r={11} fill={ART.signYellow} />
      </>
    ),
    vehicles: [
      {
        id: "mixer",
        ...RED_MIXER,
        x: 430,
        y: 358,
        speed: 140,
        go: 0,
        mark: "go",
        label: { ka: "სატვირთო", en: "Lorry", ru: "Грузовик" },
        caption: {
          ka: "ყვითელი სიგნალი მოძრაობას არ კრძალავს: სატვირთო სიფრთხილით გადადის.",
          en: "The yellow lamp does not forbid driving on: the lorry crosses with care.",
          ru: "Жёлтый сигнал не запрещает движение: грузовик осторожно переезжает.",
        },
      },
      {
        id: "white",
        ...WHITE_CAR,
        x: 450,
        y: 290,
        go: 5,
        still: 5.6,
        mark: "stop",
        label: { ka: "მსუბუქი", en: "Car", ru: "Легковой" },
        caption: {
          ka: "რკინიგზის გადასასვლელზე მობრუნება აკრძალულია.",
          en: "Turning back on a level crossing is forbidden.",
          ru: "На железнодорожном переезде разворот запрещён.",
        },
      },
    ],
  }),
  "white",
  uTurn({ x: 450, y: 290, turnAt: 665, r: 68, back: 330 }),
);
