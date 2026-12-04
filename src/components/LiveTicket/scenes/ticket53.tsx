import { crossroad } from "../crossroad";
import { RED_CAR, TRAM, truck } from "../vehicles";

/**
 * Ticket 53, copied from its photo: no signs, so the roads are equal. The two trams don't cross each other's way and go together; then our
 * car is on the truck's right.
 */
export default crossroad({
  lanes: [84, 76],
  scale: 0.8,
  arms: {
    n: { crosswalk: true },
    e: { crosswalk: true },
    s: { centre: "solid", crosswalk: true },
    w: { crosswalk: true },
  },
  buildings: [
    [0, 0, 290, 108],
    [712, 0, 294, 108],
  ],
  trees: [
    [340, 40, 26],
    [670, 36, 24],
    [270, 440, 32],
    [200, 470],
  ],
  vehicles: [
    {
      id: "tram1",
      ...TRAM,
      from: "n",
      to: "e",
      go: 0,
      label: { ka: "ტრამვაები", en: "Trams", ru: "Трамваи" },
      caption: {
        ka: "უპირატესობა ტრამვაებს აქვთ. ისინი ერთმანეთს ხელს არ უშლიან და ერთად გადიან.",
        en: "On equal roads trams have priority. These two don't get in each other's way and go together.",
        ru: "На равнозначных дорогах у трамваев преимущество. Эти два друг другу не мешают и едут вместе.",
      },
    },
    {
      id: "tram2",
      ...TRAM,
      from: "e",
      to: "n",
      numberRight: true,
      go: 0,
    },
    {
      id: "car",
      ...RED_CAR,
      from: "s",
      to: "n",
      go: 2.4,
      label: { ka: "მსუბუქი", en: "Car", ru: "Легковой" },
      caption: {
        ka: "მსუბუქი სატვირთოს მარჯვნიდან უახლოვდება, ამიტომ მასზე ადრე გადის.",
        en: "The car comes from the truck's right, so it goes before it.",
        ru: "Легковой приближается к грузовику справа, поэтому едет раньше него.",
      },
    },
    {
      id: "truck",
      ...truck({}),
      from: "w",
      to: "e",
      go: 4.8,
      label: { ka: "სატვირთო", en: "Truck", ru: "Грузовик" },
      caption: {
        ka: "სატვირთოს მარჯვნივ მსუბუქი ჰყავდა, ამიტომ ბოლოს გადის.",
        en: "The car was on the truck's right, so the truck goes last.",
        ru: "Справа от грузовика был легковой, поэтому грузовик едет последним.",
      },
    },
  ],
});
