import { crossroad } from "../crossroad";
import { atSpeed, FieldRoads, GREEN_TRACTOR, HORSE_CART } from "../farm";
import { WHITE_CAR } from "../vehicles";

/**
 * Ticket 97, copied from its photo: our road has asphalt, the one across it is a dirt road. The tractor and the car face
 * each other on the dirt road, the horse cart is on ours.
 */
const scene = crossroad({
  lanes: [80, 56],
  scale: 0.8,
  arms: { n: {}, e: {}, s: {}, w: {} },
  surface: (
    <FieldRoads
      vertical={[423, 583]}
      horizontal={[215, 327]}
      west
      paved
      trees={[
        [60, 60, 38],
        [160, 110, 32],
        [250, 50, 36],
        [350, 120, 30],
        [650, 130, 30],
        [740, 70, 34],
        [830, 130, 32],
        [930, 80, 36],
        [70, 470, 28],
        [930, 470, 28],
      ]}
    />
  ),
  vehicles: [
    {
      id: "cart",
      ...HORSE_CART,
      from: "s",
      to: "n",
      go: 0,
      label: { ka: "მეხრე", en: "Horse cart", ru: "Повозка" },
      caption: {
        ka: "მეხრე მოასფალტებულ გზაზეა, ტრაქტორი კი გრუნტოვანიდან გამოდის და უთმობს.",
        en: "The cart is on the paved road; the tractor comes off a dirt road and gives way.",
        ru: "Повозка на дороге с покрытием, а трактор выезжает с грунтовой и уступает.",
      },
    },
    {
      id: "tractor",
      ...GREEN_TRACTOR,
      from: "w",
      to: "e",
      go: 3,
      label: { ka: "ტრაქტორი", en: "Tractor", ru: "Трактор" },
      caption: {
        ka: "ტრაქტორი პირდაპირ მიდის, ამიტომ მარცხნივ მომხვევი მსუბუქი მას უთმობს.",
        en: "The tractor goes straight on, so the oncoming car, which is turning left, gives way to it.",
        ru: "Трактор едет прямо, поэтому встречный легковой, который поворачивает налево, ему уступает.",
      },
    },
    {
      id: "car",
      ...WHITE_CAR,
      from: "e",
      to: "s",
      go: 5.6,
      label: { ka: "მსუბუქი", en: "Car", ru: "Легковой" },
      caption: {
        ka: "მსუბუქი მარცხნივ უხვევს, ამიტომ შემხვედრ ტრაქტორს უთმობს და ბოლოს გადის.",
        en: "The car turns left, so it gives way to the oncoming tractor and goes last.",
        ru: "Легковой поворачивает налево, поэтому уступает встречному трактору и едет последним.",
      },
    },
  ],
});

export default atSpeed(scene, "cart", 135);
