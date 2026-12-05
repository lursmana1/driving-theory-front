import { crossroad } from "../crossroad";
import { Officer, OfficerCloseUp } from "../people";
import { BLUE_CAR, POLICE, truck } from "../vehicles";

/**
 * Ticket 55, copied from its photo: the officer faces us with one arm up. The police car has its beacon and siren on, but the officer's
 * signal binds it too, so nobody goes.
 */
export default crossroad({
  lanes: [62, 72],
  scale: 0.68,
  arms: {
    n: {},
    e: { crosswalk: true },
    s: { in: 2, out: 2, centre: "dashed", crosswalk: true },
    w: { crosswalk: true },
  },
  buildings: [
    [0, 0, 330, 90],
    [680, 0, 326, 90],
  ],
  trees: [
    [300, 130, 22],
    [720, 130, 22],
    [130, 450, 30],
    [880, 440, 32],
  ],
  surface: (
    <>
      <Officer x={503} y={236} facing="s" arms="up" />
      <OfficerCloseUp x={150} y={110} />
    </>
  ),
  vehicles: [
    {
      id: "police",
      ...POLICE,
      from: "w",
      to: "e",
      stays: true,
      go: 0,
      mark: "stop",
      label: { ka: "პოლიცია", en: "Police", ru: "Полиция" },
      caption: {
        ka: "ციმციმა ჩართულია, მაგრამ მარეგულირებლის სიგნალი პოლიციისთვისაც სავალდებულოა.",
        en: "The beacon is on, but the police car must obey the officer's signal too.",
        ru: "Маячок включён, но сигнал регулировщика обязателен и для полиции.",
      },
    },
    {
      id: "truck",
      ...truck({}),
      from: "e",
      to: "w",
      stays: true,
      go: 3.5,
      mark: "stop",
      label: { ka: "სატვირთო, ლურჯი", en: "Truck, blue", ru: "Грузовик, синий" },
      caption: {
        ka: "აწეული ხელი ნიშნავს „ყურადღება, სდექ“: სატვირთოც და ლურჯიც ჩერდება.",
        en: "A raised arm means “attention, stop”: the truck and the blue car stop too.",
        ru: "Поднятая рука значит «внимание, стоп»: грузовик и синий тоже стоят.",
      },
    },
    { id: "blue", ...BLUE_CAR, from: "s", to: "n", stays: true, go: 3.5, numberRight: true },
  ],
});
