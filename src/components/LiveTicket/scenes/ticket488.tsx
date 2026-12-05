import { crossroad, Sign } from "../crossroad";
import { BusLaneRightSign } from "../placesF";
import { WHITE_CAR } from "../vehicles";

/**
 * Ticket 488, copied from its photo: sign 5.13.2 under "give way": on the road we meet everyone drives to the left, and only buses to the
 * right, in a lane of their own. The same car shows the directions.
 */
export default crossroad({
  lanes: [88, 84],
  scale: 0.8,
  centreY: 240,
  arms: {
    n: { centre: "dashed" },
    e: { centre: "solid" },
    s: { centre: "dashed" },
    w: { centre: "solid" },
  },
  grass: [
    [0, 0, 380, 120],
    [626, 0, 380, 120],
  ],
  trees: [
    [60, 70, 32],
    [170, 50, 28],
    [280, 80, 30],
    [730, 70, 30],
    [840, 50, 28],
    [950, 80, 32],
    [330, 420, 38],
    [90, 460, 32],
    [920, 450, 34],
  ],
  surface: (
    <>
      <g transform="translate(740 384) scale(1.3)">
        <Sign type="giveWay" x={0} y={0} />
      </g>
      <g transform="translate(740 464) scale(1.25)">
        <BusLaneRightSign x={0} y={0} />
      </g>
    </>
  ),
  vehicles: [
    {
      id: "straight",
      ...WHITE_CAR,
      copyOf: "straight",
      from: "s",
      to: "n",
      go: 1.8,
      mark: "go",
      label: { ka: "პირდაპირ", en: "Straight on", ru: "Прямо" },
      caption: {
        ka: "ლურჯი ნიშანი გადასაკვეთ გზას ეხება: პირდაპირ წასვლა შეგიძლია.",
        en: "The blue sign is about the road you are crossing: you may go straight on.",
        ru: "Синий знак относится к пересекаемой дороге: прямо ехать можно.",
      },
    },
    {
      id: "left",
      ...WHITE_CAR,
      copyOf: "straight",
      from: "s",
      to: "w",
      go: 4.8,
      mark: "go",
      label: { ka: "მარცხნივ", en: "Left", ru: "Налево" },
      caption: {
        ka: "ზედა ისარი მარცხნივ არის მიმართული: იქით ყველა მანქანას შეუძლია მოხვევა.",
        en: "The upper arrow points left: every car may turn that way.",
        ru: "Верхняя стрелка указывает налево: туда могут повернуть все машины.",
      },
    },
    {
      id: "back",
      ...WHITE_CAR,
      copyOf: "straight",
      from: "s",
      to: "s",
      go: 8.4,
      mark: "go",
      label: { ka: "მობრუნება", en: "U-turn", ru: "Разворот" },
      caption: {
        ka: "მობრუნებაც შეგიძლია: გზაჯვარედინზე მას არაფერი კრძალავს.",
        en: "You may also make a U-turn: nothing forbids it at this junction.",
        ru: "Можно и развернуться: на перекрёстке это ничто не запрещает.",
      },
    },
    {
      id: "right",
      ...WHITE_CAR,
      copyOf: "straight",
      from: "s",
      to: "e",
      numberRight: true,
      stays: true,
      go: 13.8,
      mark: "stop",
      label: { ka: "მარჯვნივ", en: "Right", ru: "Направо" },
      caption: {
        ka: "მარჯვნივ მხოლოდ სამარშრუტო ტრანსპორტის ზოლია: იქ მოძრაობა გეკრძალება.",
        en: "To the right there is only a lane for buses: you may not drive there.",
        ru: "Направо ведёт только полоса для маршрутного транспорта: тебе туда нельзя.",
      },
    },
  ],
});
