import { KeeperHouse, LevelCrossing, RailSignal, SideRoad } from "../crossings";
import { roadway } from "../roadway";
import { withTrain } from "../trains";
import { RED_CAR } from "../vehicles";

const YELLOW_AT = 4.6;

/** Ticket 421, copied from its photo: the train has almost passed, the lamp is still red. The car may go when it flashes yellow. */
export default withTrain(
  roadway({
    lane: 74,
    oncoming: 1,
    ours: 1,
    centreY: 246,
    country: true,
    scale: 0.66,
    surface: <SideRoad x={250} edge={172} width={120} up />,
    markings: <path d="M6 246H540M740 246H1006" strokeDasharray="30 22" />,
    trees: [[70, 70, 36], [440, 50, 34], [800, 60, 32], [930, 80, 38], [80, 470, 40], [240, 490, 34], [900, 470, 40]],
    objects: (
      <>
        <LevelCrossing tracks={[640]} top={172} bottom={320} />
        <KeeperHouse x={366} y={444} />
        <RailSignal x={540} y={438} red="right" yellowFrom={YELLOW_AT} />
      </>
    ),
    vehicles: [
      {
        id: "red",
        ...RED_CAR,
        x: 482,
        y: 283,
        speed: 130,
        go: YELLOW_AT + 0.8,
        label: { ka: "წითელი", en: "Red", ru: "Красный" },
        caption: {
          ka: "მოციმციმე ყვითელი აინთო: ახლა შეგიძლია გზა სიფრთხილით განაგრძო.",
          en: "The light flashes yellow: now you may drive on with care.",
          ru: "Замигал жёлтый: теперь можно осторожно ехать дальше.",
        },
      },
    ],
  }),
  { x: 640, front: 640, carriages: 2, speed: 200, lastFront: 1210 },
  {
    until: YELLOW_AT,
    still: 1.4,
    label: { ka: "მატარებელი", en: "Train", ru: "Поезд" },
    caption: {
      ka: "მატარებლის გავლა საკმარისი არ არის: სანამ წითელი ანთია, ადგილიდან არ დაიძრა.",
      en: "It is not enough that the train has passed: wait as long as the light is red.",
      ru: "Мало того, что поезд прошёл: пока горит красный, стой на месте.",
    },
  },
);
