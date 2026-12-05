import { crossroad } from "../crossroad";
import { PURPLE_CAR } from "../placesI";
import { BUS, TRAM, truck } from "../vehicles";

/**
 * Ticket 100, copied from its photo (the place of ticket 101): every light flashes yellow, so the roads are equal. The tram has priority and
 * nobody crosses the path of the car turning right; the bus waits for the car on its right, the truck turning left for the bus.
 */
export default crossroad({
  lanes: [62, 72],
  scale: 0.7,
  arms: {
    n: { in: 2, out: 2, light: "yellowFlashing" },
    e: { crosswalk: true, light: "yellowFlashing" },
    s: { in: 2, out: 2, light: "yellowFlashing" },
    w: { crosswalk: true, light: "yellowFlashing" },
  },
  rails: [{ from: "s", to: "n" }],
  trees: [
    [60, 60, 30],
    [180, 70, 30],
    [300, 60, 30],
    [700, 60, 30],
    [820, 70, 30],
    [940, 60, 30],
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
      label: { ka: "ტრამვაი, მსუბუქი", en: "Tram, car", ru: "Трамвай, легковой" },
      caption: {
        ka: "ტრამვაის უპირატესობა აქვს, მარჯვნივ მიმავალი მსუბუქის გზას კი არავინ კვეთს.",
        en: "The tram has priority; nobody crosses the path of the car turning right.",
        ru: "У трамвая преимущество, а путь легкового, едущего направо, никто не пересекает.",
      },
    },
    {
      id: "car",
      ...PURPLE_CAR,
      from: "s",
      to: "e",
      lane: 2,
      go: 0,
    },
    {
      id: "bus",
      ...BUS,
      from: "w",
      to: "e",
      go: 3,
      label: { ka: "ავტობუსი", en: "Bus", ru: "Автобус" },
      caption: {
        ka: "ციმციმა ყვითელზე გზები თანაბარია: ავტობუსი მარჯვნიდან მომავალ მსუბუქს უთმობს.",
        en: "Flashing yellow means equal roads: the bus gives way to the car on its right.",
        ru: "При мигающем жёлтом дороги равнозначные: автобус уступает легковому справа.",
      },
    },
    {
      id: "truck",
      ...truck({ cab: "#f08a1c", bed: "#e6ebef", inside: "#c9d1d9", box: true }),
      from: "e",
      to: "s",
      go: 6,
      label: { ka: "სატვირთო", en: "Truck", ru: "Грузовик" },
      caption: {
        ka: "სატვირთო მარცხნივ უხვევს: უთმობს ტრამვაის და პირდაპირ მიმავალ ავტობუსს.",
        en: "The truck turns left: it gives way to the tram and to the bus going straight on.",
        ru: "Грузовик поворачивает налево: уступает трамваю и автобусу, едущему прямо.",
      },
    },
  ],
});
