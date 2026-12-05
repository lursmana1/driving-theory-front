import { crossroad } from "../crossroad";
import { Officer, OfficerCloseUp } from "../people";
import { BLACK_CAR, BUS, MOTORCYCLE } from "../vehicles";

/**
 * Ticket 209, copied from its photo: the officer faces the far road with his right arm forward. The bus comes from his left side, the
 * motorcycle from his chest side and turns right, the black car from his right side.
 */
export default crossroad({
  lanes: [58, 74],
  scale: 0.66,
  arms: {
    n: { sign: "giveWay" },
    e: { crosswalk: true, sign: "main" },
    s: { crosswalk: true, sign: "giveWay" },
    w: { crosswalk: true, sign: "main" },
  },
  main: ["w", "e"],
  buildings: [
    [0, 0, 330, 100],
    [690, 0, 316, 100],
  ],
  trees: [
    [370, 40, 22],
    [640, 40, 22],
    [130, 450, 30],
    [880, 440, 30],
  ],
  surface: (
    <>
      <Officer x={548} y={258} facing="n" arms="forward" />
      <OfficerCloseUp x={860} y={130} />
    </>
  ),
  vehicles: [
    {
      id: "bus",
      ...BUS,
      from: "w",
      to: "e",
      go: 0,
      mark: "go",
      label: { ka: "ავტობუსი", en: "Bus", ru: "Автобус" },
      caption: {
        ka: "ავტობუსი მარეგულირებლის მარცხენა გვერდიდან მოდის: ყველა მიმართულება ღიაა.",
        en: "The bus comes from the officer's left side: it may go in any direction.",
        ru: "Автобус едет со стороны левого бока регулировщика: ему можно в любом направлении.",
      },
    },
    {
      id: "moto",
      ...MOTORCYCLE,
      from: "n",
      to: "w",
      go: 3,
      mark: "go",
      label: { ka: "მოტოციკლი", en: "Motorcycle", ru: "Мотоцикл" },
      caption: {
        ka: "მოტოციკლი მკერდის მხრიდან მოდის და მარჯვნივ უხვევს: ეს დასაშვებია.",
        en: "The motorcycle comes from his chest side and turns right: that is allowed.",
        ru: "Мотоцикл едет со стороны груди и поворачивает направо: так можно.",
      },
    },
    {
      id: "car",
      ...BLACK_CAR,
      from: "e",
      to: "w",
      stays: true,
      go: 5.6,
      mark: "stop",
      label: { ka: "მსუბუქი", en: "Car", ru: "Легковой" },
      caption: {
        ka: "მსუბუქი მარჯვენა გვერდიდან მოდის: ამ ჟესტზე მან უნდა გაჩერდეს.",
        en: "The car comes from his right side: at this signal it must stop.",
        ru: "Легковой едет со стороны правого бока: при этом сигнале он должен стоять.",
      },
    },
  ],
});
