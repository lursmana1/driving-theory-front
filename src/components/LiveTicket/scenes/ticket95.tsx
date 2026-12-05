import { crossroad } from "../crossroad";
import { BOX_TRUCK } from "../placesK";
import { CREAM_CAR } from "../vehicles";

/**
 * Ticket 95, copied from its photo: a T-junction of equal roads with no signs. Our car crosses the crosswalk and turns left; the truck
 * comes from its right and goes the same way, straight on.
 */
export default crossroad({
  lanes: [86, 72],
  scale: 0.72,
  arms: {
    e: { centre: "dashed" },
    s: { centre: "dashed", crosswalk: true },
    w: { centre: "dashed" },
  },
  grass: [
    [0, 0, 1006, 120],
    [0, 340, 330, 202],
    [676, 340, 330, 202],
  ],
  trees: [
    [70, 50, 34],
    [200, 60, 30],
    [330, 40, 34],
    [470, 60, 30],
    [610, 40, 34],
    [750, 60, 30],
    [890, 40, 34],
    [120, 470, 30],
    [880, 470, 30],
  ],
  vehicles: [
    {
      id: "truck",
      ...BOX_TRUCK,
      from: "e",
      to: "w",
      go: 0,
      label: { ka: "სატვირთო", en: "Truck", ru: "Грузовик" },
      caption: {
        ka: "სატვირთო მსუბუქს მარჯვნიდან უახლოვდება, ამიტომ მას აქვს უპირატესობა.",
        en: "The roads are equal and the truck comes from the car's right: it has priority.",
        ru: "Дороги равнозначные, и грузовик подъезжает к легковому справа: у него преимущество.",
      },
    },
    {
      id: "car",
      ...CREAM_CAR,
      from: "s",
      to: "w",
      go: 3,
      label: { ka: "მსუბუქი", en: "Car", ru: "Легковой" },
      caption: {
        ka: "მსუბუქი სატვირთოს უთმობს და მისი გავლის შემდეგ უხვევს მარცხნივ.",
        en: "The car gives way to the truck and turns left after it has passed.",
        ru: "Легковой уступает грузовику и поворачивает налево после него.",
      },
    },
  ],
});
