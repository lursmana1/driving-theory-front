import { crossroad } from "../crossroad";
import { TRAM, VAN, WHITE_CAR, truck } from "../vehicles";

/**
 * Ticket 72, copied from its photo: the lights are off and there are no signs, so the roads are equal. The tram goes first; then each one
 * waits for the one on its right: the yellow van, the white car, the truck.
 */
export default crossroad({
  lanes: [62, 72],
  scale: 0.7,
  arms: {
    n: { in: 2, out: 2, light: "off" },
    e: { crosswalk: true, light: "off" },
    s: { in: 2, out: 2, crosswalk: true, light: "off" },
    w: { crosswalk: true, light: "off" },
  },
  rails: [{ from: "s", to: "n" }],
  grass: [
    [0, 0, 330, 120],
  ],
  trees: [
    [60, 60, 30],
    [200, 60, 30],
    [700, 50, 28],
    [900, 50, 28],
    [120, 460, 30],
    [880, 460, 30],
  ],
  vehicles: [
    {
      id: "tram",
      ...TRAM,
      from: "n",
      to: "s",
      go: 0,
      label: { ka: "ტრამვაი", en: "Tram", ru: "Трамвай" },
      caption: {
        ka: "შუქნიშანი არ მუშაობს, გზები თანაბარია: ტრამვაის უპირატესობა აქვს.",
        en: "The lights are off and the roads are equal: the tram has priority.",
        ru: "Светофор не работает, дороги равнозначные: у трамвая преимущество.",
      },
    },
    {
      id: "yellow",
      ...VAN,
      from: "w",
      to: "e",
      go: 2.6,
      label: { ka: "ყვითელი", en: "Yellow", ru: "Жёлтый" },
      caption: {
        ka: "ყვითელს მარჯვნიდან არავინ უახლოვდება, ამიტომ ტრამვაის შემდეგ გადის.",
        en: "Nobody comes from the yellow van's right, so it goes after the tram.",
        ru: "Справа от жёлтого никого нет, поэтому он едет после трамвая.",
      },
    },
    {
      id: "white",
      ...WHITE_CAR,
      from: "n",
      to: "e",
      lane: 2,
      go: 5.2,
      label: { ka: "თეთრი", en: "White", ru: "Белый" },
      caption: {
        ka: "თეთრი მარჯვნიდან მომავალ ყვითელს უთმობს, შემდეგ თვითონ გადის.",
        en: "The white car gives way to the yellow van on its right, then goes.",
        ru: "Белый уступает жёлтому справа, затем едет сам.",
      },
    },
    {
      id: "truck",
      ...truck({ cab: "#f08a1c", bed: "#e6ebef", inside: "#c9d1d9", box: true }),
      from: "e",
      to: "s",
      go: 7.8,
      label: { ka: "სატვირთო", en: "Truck", ru: "Грузовик" },
      caption: {
        ka: "სატვირთო მარჯვნიდან მომავალ თეთრს უთმობს და ბოლოს გადის.",
        en: "The truck gives way to the white car on its right and goes last.",
        ru: "Грузовик уступает белому справа и едет последним.",
      },
    },
  ],
});
