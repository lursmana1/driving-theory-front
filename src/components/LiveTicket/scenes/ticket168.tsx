import { medianUTurn } from "../medianUTurn";
import { withSecondTurn } from "../signals";

/** Ticket 168, copied from its photo: a stop line is painted in the gap between the grass strips, so its red light counts. */
export default withSecondTurn(
  medianUTurn({
    greenAt: 7,
    label: { ka: "გაჩერება", en: "Stop", ru: "Остановка" },
    caption: {
      ka: "გამყოფ ზოლებს შორის „სდექ“ ხაზია: წითელზე იქ უნდა გაჩერდე.",
      en: "There is a stop line between the grass strips: on red you must stop there.",
      ru: "Между разделительными полосами есть стоп-линия: на красный там нужно остановиться.",
    },
  }),
  "car",
  {
    start: 7,
    still: 8.4,
    label: { ka: "მობრუნება", en: "U-turn", ru: "Разворот" },
    caption: {
      ka: "მწვანე აინთო: ახლა შეგიძლია მობრუნება დაასრულო.",
      en: "Green is on: now you may finish the U-turn.",
      ru: "Загорелся зелёный: теперь можно закончить разворот.",
    },
  },
);
