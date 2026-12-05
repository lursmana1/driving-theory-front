import { crossroad } from "../crossroad";
import { BUS, TRAM, truck } from "../vehicles";

/**
 * Ticket 87, copied from its photo: no signs, so the roads are equal. The tram goes first; nobody comes from the bus's right, and the truck
 * turning left gives way to the bus going straight on.
 */
export default crossroad({
  lanes: [62, 76],
  scale: 0.72,
  arms: {
    n: { in: 2, out: 2 },
    e: { crosswalk: true },
    s: { in: 2, out: 2, crosswalk: true },
    w: {},
  },
  rails: [{ from: "s", to: "n" }],
  buildings: [
    [0, 0, 270, 96],
    [740, 0, 266, 110],
  ],
  trees: [
    [330, 40],
    [680, 40],
    [920, 470, 32],
    [90, 470, 30],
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
        ka: "თანაბარ გზებზე ტრამვაის უპირატესობა აქვს, ამიტომ პირველი გადის.",
        en: "On equal roads a tram has priority, so it goes first.",
        ru: "На равнозначных дорогах у трамвая преимущество, поэтому он едет первым.",
      },
    },
    {
      id: "bus",
      ...BUS,
      from: "w",
      to: "e",
      go: 2.8,
      label: { ka: "ავტობუსი", en: "Bus", ru: "Автобус" },
      caption: {
        ka: "ავტობუსს მარჯვნიდან არავინ უახლოვდება, ამიტომ ტრამვაის შემდეგ გადის.",
        en: "Nobody comes from the bus's right, so it goes after the tram.",
        ru: "Справа от автобуса никого нет, поэтому он едет после трамвая.",
      },
    },
    {
      id: "truck",
      ...truck({ cab: "#f2f4f6", bed: "#d5dbe1", inside: "#aeb7c0", box: true }),
      from: "e",
      to: "s",
      go: 5.6,
      label: { ka: "სატვირთო", en: "Truck", ru: "Грузовик" },
      caption: {
        ka: "სატვირთო მარცხნივ უხვევს და პირდაპირ მიმავალ ავტობუსს უთმობს.",
        en: "The truck turns left and gives way to the bus going straight on.",
        ru: "Грузовик поворачивает налево и уступает автобусу, едущему прямо.",
      },
    },
  ],
});
