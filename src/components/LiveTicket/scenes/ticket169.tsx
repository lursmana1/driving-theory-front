import { medianUTurn } from "../medianUTurn";
import { slower } from "../signals";

/** Ticket 169, copied from its photo: the same place as ticket 168, but without a stop line in the gap. */
export default slower(
  medianUTurn({
    mark: "go",
    label: { ka: "მობრუნება გაუჩერებლად", en: "U-turn without stopping", ru: "Разворот без остановки" },
    caption: {
      ka: "აქ „სდექ“ ხაზი არ არის: წითელთან არ ჩერდები, თუ სხვებს ხელს არ უშლი.",
      en: "No stop line here: you don't stop at the red if you hinder nobody.",
      ru: "Стоп-линии здесь нет: на красный не останавливаешься, если никому не мешаешь.",
    },
  }),
  1.15,
);
