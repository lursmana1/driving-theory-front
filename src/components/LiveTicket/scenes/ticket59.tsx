import { crossroad } from "../crossroad";
import { MAN_DARK } from "../people";
import { MOTORCYCLE, WHITE_CAR } from "../vehicles";
import { LivingStreetSign } from "../yards";

/**
 * Ticket 59, copied from its photo: a living street begins on the right, behind a crosswalk. The white car turns into it
 * from the middle of our wide lane; the motorcycle beside it, on the right, goes straight on.
 */
export default crossroad({
  lanes: [124, 76],
  scale: 0.8,
  arms: { n: { centre: "dashed" }, e: { crosswalk: true }, s: { centre: "dashed" } },
  trees: [
    [330, 60, 24],
    [330, 210, 22],
    [330, 360, 24],
    [330, 490, 22],
    [680, 50, 24],
    [690, 140, 22],
    [800, 130, 26],
    [920, 140, 24],
    [800, 410, 26],
    [920, 400, 24],
    [860, 500, 28],
  ],
  surface: <LivingStreetSign x={690} y={440} />,
  vehicles: [
    {
      id: "moto",
      ...MOTORCYCLE,
      from: "s",
      to: "n",
      lane: 1.3,
      numberRight: true,
      go: 0,
      label: { ka: "მოტოციკლი", en: "Motorcycle", ru: "Мотоцикл" },
      caption: {
        ka: "მოტოციკლი მსუბუქს მარჯვნიდან უახლოვდება, ამიტომ პირველი გადის.",
        en: "The motorcycle is on the car's right, so it goes first.",
        ru: "Мотоцикл приближается к легковому справа, поэтому едет первым.",
      },
    },
    {
      id: "man",
      ...MAN_DARK,
      walks: "e",
      from: "n",
      ahead: 14,
      go: 2.2,
      label: { ka: "ქვეითი", en: "Pedestrian", ru: "Пешеход" },
      caption: {
        ka: "მოხვევისას მძღოლი გადასასვლელზე შესულ ქვეითსაც ატარებს.",
        en: "When turning, the driver also lets the pedestrian on the crosswalk pass.",
        ru: "При повороте водитель пропускает и пешехода, который вышел на переход.",
      },
    },
    {
      id: "car",
      ...WHITE_CAR,
      from: "s",
      to: "e",
      lane: 0.82,
      go: 5.2,
      label: { ka: "მსუბუქი", en: "Car", ru: "Легковой" },
      caption: {
        ka: "მსუბუქმა ორივეს დაუთმო და დაბალი სიჩქარით უხვევს.",
        en: "The car gave way to both and turns at low speed.",
        ru: "Легковой уступил обоим и поворачивает на малой скорости.",
      },
    },
  ],
});
