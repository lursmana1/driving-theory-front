import { roadway } from "../roadway";
import { BICYCLE, WHITE_CAR } from "../vehicles";
import { CycleCrossing } from "../yards";

/** Ticket 1270, copied from its photo: a cycle path crosses a four-lane street away from any junction, without lights. */
export default roadway({
  lane: 80,
  oncoming: 2,
  ours: 2,
  centreY: 230,
  centre: "double",
  scale: 0.8,
  trees: [
    [60, 34, 24],
    [190, 30, 26],
    [330, 34, 24],
    [660, 32, 26],
    [800, 34, 24],
    [940, 30, 26],
    [70, 444, 26],
    [210, 450, 28],
    [350, 444, 26],
    [670, 448, 28],
    [810, 444, 26],
    [940, 450, 28],
  ],
  objects: <CycleCrossing x={540} top={70} bottom={390} />,
  vehicles: [
    {
      id: "car",
      ...WHITE_CAR,
      x: 200,
      y: 350,
      speed: 180,
      go: 0,
      label: { ka: "მსუბუქი", en: "Car", ru: "Легковой" },
      caption: {
        ka: "აქ გზაჯვარედინი არ არის: გზაზე მოძრავ მსუბუქს უპირატესობა აქვს.",
        en: "This is not a junction: the car driving on the road has priority.",
        ru: "Это не перекрёсток: преимущество у легкового, который едет по дороге.",
      },
    },
    {
      id: "bike",
      ...BICYCLE,
      x: 540,
      y: 432,
      heading: -90,
      moves: [60],
      speed: 120,
      leaving: 140,
      go: 3,
      label: { ka: "ველოსიპედი", en: "Bicycle", ru: "Велосипед" },
      caption: {
        ka: "ველობილიკიდან გზის გადაკვეთისას ველოსიპედის მძღოლი მანქანებს უთმობს.",
        en: "Where a cycle path crosses the road, the cyclist gives way to vehicles.",
        ru: "Там, где велодорожка пересекает дорогу, велосипедист уступает машинам.",
      },
    },
  ],
});
