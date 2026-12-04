import { Shelter } from "../roadside";
import { roadway } from "../roadway";
import { POLICE, RED_CAR, YELLOW_CAR } from "../vehicles";

/**
 * Ticket 1016, copied from its photo: two lanes our way. The police car with its beacon on comes up behind the red car,
 * the yellow car is beside the red one, in the lane it has to move into.
 */
export default roadway({
  lane: 92,
  oncoming: 2,
  ours: 2,
  centreY: 262,
  centre: "solid",
  scale: 0.8,
  trees: [
    [70, 34, 22],
    [330, 34, 22],
    [600, 34, 22],
    [880, 34, 22],
    [470, 500, 24],
    [860, 500, 24],
  ],
  objects: <Shelter x={640} y={470} />,
  vehicles: [
    {
      id: "yellow",
      ...YELLOW_CAR,
      x: 400,
      y: 400,
      go: 0,
      label: { ka: "ყვითელი", en: "Yellow", ru: "Жёлтый" },
      caption: {
        ka: "წითელმა ზოლი უნდა შეიცვალოს, ამიტომ ჯერ ყვითელს ატარებს: ის მარჯვენა ზოლშია.",
        en: "The red car has to change lanes, so first it lets the yellow one pass in the right lane.",
        ru: "Красному нужно перестроиться, поэтому сначала он пропускает жёлтый в правой полосе.",
      },
    },
    {
      id: "red",
      ...RED_CAR,
      x: 380,
      y: 308,
      shifts: [[420, 660, 400]],
      speed: 150,
      blinker: "right",
      go: 2.2,
      label: { ka: "წითელი", en: "Red", ru: "Красный" },
      caption: {
        ka: "წითელი მარჯვენა ზოლში გადადის და პოლიციას გზას უთავისუფლებს.",
        en: "The red car moves into the right lane and clears the way for the police car.",
        ru: "Красный переходит в правую полосу и освобождает дорогу полиции.",
      },
    },
    {
      id: "police",
      ...POLICE,
      x: 200,
      y: 308,
      go: 4.4,
      label: { ka: "პოლიცია", en: "Police", ru: "Полиция" },
      caption: {
        ka: "ციმციმა და ხმოვანი სიგნალი ჩართულია: პოლიციას გზას უთავისუფლებენ.",
        en: "The beacon and siren are on: others clear the way for the police car.",
        ru: "Маячок и сирена включены: полиции освобождают дорогу.",
      },
    },
  ],
});
