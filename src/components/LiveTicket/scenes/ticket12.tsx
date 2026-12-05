import { ringAt, ringEntry, ringExit, ringJunction } from "../placesJ";
import { GREY_CAR, MOTORCYCLE } from "../vehicles";

/**
 * Ticket 12, copied from its photo: the grey car stands at a give-way sign and line before the roundabout; the motorcycle is already on
 * the ring, so the car lets it pass and only then enters.
 */
export default ringJunction({
  scale: 0.62,
  vehicles: [
    {
      id: "moto",
      ...MOTORCYCLE,
      lines: [ringAt(150), ringAt(35), ringExit("e")],
      radii: [134, 70],
      blinker: "right",
      go: 0,
      label: { ka: "მოტოციკლი", en: "Motorcycle", ru: "Мотоцикл" },
      caption: {
        ka: "მოტოციკლი უკვე წრეზეა და გზას განაგრძობს.",
        en: "The motorcycle is already on the ring and keeps going.",
        ru: "Мотоцикл уже на кольце и едет дальше.",
      },
    },
    {
      id: "car",
      ...GREY_CAR,
      lines: [ringEntry("s", 250), ringAt(40), ringAt(-50), ringExit("n")],
      radii: [70, 134, 70],
      blinker: "right",
      go: 2.6,
      label: { ka: "მსუბუქი", en: "Car", ru: "Легковой" },
      caption: {
        ka: "მსუბუქის წინ „დაუთმე გზა“ დგას, ამიტომ წრეზე მყოფ მოტოციკლს უთმობს.",
        en: "The car has a give-way sign, so it gives way to the motorcycle on the ring.",
        ru: "Перед легковым знак «Уступите дорогу», поэтому он уступает мотоциклу на кольце.",
      },
    },
  ],
});
