import { crossroad } from "../crossroad";
import { MAN_WHITE, WOMAN_ORANGE } from "../people";
import { WHITE_CAR } from "../vehicles";

/**
 * Ticket 171, copied from its photo: no signs, lights or crosswalk. Two people step onto the road the white car turns into.
 */
export default crossroad({
  lanes: [84, 80],
  scale: 0.8,
  arms: {
    n: { centre: "dashed" },
    e: { centre: "solid" },
    s: { centre: "dashed" },
    w: { centre: "solid" },
  },
  grass: [[0, 0, 385, 150]],
  buildings: [
    [0, 0, 250, 90],
    [700, 0, 306, 100],
  ],
  trees: [
    [320, 60, 26],
    [860, 140, 24],
  ],
  vehicles: [
    {
      id: "man",
      ...MAN_WHITE,
      walks: "e",
      from: "s",
      ahead: 40,
      shift: 20,
      go: 0,
      label: { ka: "ქვეითები", en: "Pedestrians", ru: "Пешеходы" },
      caption: {
        ka: "გადასასვლელი მონიშნული არ არის, მაგრამ მოხვევისას ქვეითებს მაინც უთმობ.",
        en: "There is no marked crosswalk, but when you turn you still give way to pedestrians.",
        ru: "Размеченного перехода здесь нет, но при повороте ты всё равно уступаешь пешеходам.",
      },
    },
    {
      id: "woman",
      ...WOMAN_ORANGE,
      walks: "e",
      from: "s",
      ahead: 30,
      shift: 54,
      numberRight: true,
      go: 0,
    },
    {
      id: "car",
      ...WHITE_CAR,
      from: "s",
      to: "e",
      go: 3.2,
      label: { ka: "მსუბუქი", en: "Car", ru: "Легковой" },
      caption: {
        ka: "მსუბუქმა გზაზე შესული ხალხი გაატარა და ახლა უხვევს მარჯვნივ.",
        en: "The car let the people on the road pass and now turns right.",
        ru: "Легковой пропустил людей на дороге и теперь поворачивает направо.",
      },
    },
  ],
});
