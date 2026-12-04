import { crossroad } from "../crossroad";
import { FieldRoads, YELLOW_TRACTOR } from "../farm";
import { BLACK_CAR } from "../vehicles";

/** Ticket 1275, copied from its photo: two equal gravel roads between fields; the car joins ours from the right. */
export default crossroad({
  lanes: [62, 56],
  scale: 0.8,
  arms: { n: {}, e: {}, s: {} },
  surface: (
    <FieldRoads
      vertical={[441, 565]}
      horizontal={[215, 327]}
      fields={[
        [640, 0, 366, 130],
        [740, 400, 266, 142],
      ]}
      trees={[
        [60, 70, 34],
        [150, 40, 28],
        [250, 100, 36],
        [370, 60, 26],
        [70, 210, 30],
        [190, 250, 36],
        [330, 200, 28],
        [60, 380, 36],
        [160, 450, 32],
        [290, 400, 36],
        [370, 500, 28],
        [620, 170, 18],
        [720, 165, 24],
        [880, 168, 22],
        [640, 400, 22],
      ]}
    />
  ),
  vehicles: [
    {
      id: "car",
      ...BLACK_CAR,
      from: "e",
      to: "n",
      go: 0,
      label: { ka: "მსუბუქი", en: "Car", ru: "Легковой" },
      caption: {
        ka: "თანაბარმნიშვნელოვან გზებზე უპირატესობა მარჯვნიდან მოსულ მსუბუქს აქვს.",
        en: "The roads are equal, so the car coming from the right has priority.",
        ru: "Дороги равнозначные, поэтому преимущество у легкового: он приближается справа.",
      },
    },
    {
      id: "tractor",
      ...YELLOW_TRACTOR,
      from: "s",
      to: "n",
      go: 2.8,
      label: { ka: "ტრაქტორი", en: "Tractor", ru: "Трактор" },
      caption: {
        ka: "ტრაქტორი მარჯვნიდან მოახლოებულ მსუბუქს უთმობს და მერე გადის.",
        en: "The tractor gives way to the car on its right and then goes.",
        ru: "Трактор уступает легковому, который приближается справа, и едет после него.",
      },
    },
  ],
});
