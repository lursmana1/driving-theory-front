import { crossroad } from "../crossroad";
import { AMBULANCE_OFF } from "../placesK";
import { truck } from "../vehicles";

/**
 * Ticket 1022, the T-junction of ticket 132: the ambulance has no beacon on and turns left; the truck comes from its right, straight on.
 */
export default crossroad({
  lanes: [72, 72],
  scale: 0.72,
  arms: {
    e: { centre: "dashed" },
    s: { centre: "solid" },
    w: { centre: "dashed" },
  },
  buildings: [
    [140, 0, 220, 70],
    [430, 0, 200, 60],
  ],
  grass: [
    [0, 330, 400, 212],
    [606, 330, 400, 212],
  ],
  trees: [
    [80, 120, 34],
    [220, 110, 30],
    [360, 120, 32],
    [500, 100, 34],
    [640, 110, 30],
    [780, 120, 34],
    [920, 110, 30],
  ],
  vehicles: [
    {
      id: "truck",
      ...truck({}),
      from: "e",
      to: "w",
      go: 0,
      label: { ka: "სატვირთო", en: "Truck", ru: "Грузовик" },
      caption: {
        ka: "გზები თანაბარია და სატვირთო სასწრაფოს მარჯვნიდან უახლოვდება: პირველი გადის.",
        en: "The roads are equal and the truck comes from the ambulance's right: it goes first.",
        ru: "Дороги равнозначные, и грузовик подъезжает к скорой справа: он едет первым.",
      },
    },
    {
      id: "amb",
      ...AMBULANCE_OFF,
      from: "s",
      to: "w",
      go: 2.8,
      label: { ka: "სასწრაფო", en: "Ambulance", ru: "Скорая" },
      caption: {
        ka: "სასწრაფოს ციმციმა არ უნთია, ამიტომ მარჯვნიდან მომავალ სატვირთოს უთმობს.",
        en: "The ambulance has no beacon on, so it gives way to the truck on its right.",
        ru: "У скорой не включён маячок, поэтому уступает грузовику справа.",
      },
    },
  ],
});
