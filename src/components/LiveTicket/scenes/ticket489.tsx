import { BusStopSign, Shelter } from "../roadside";
import { roadway } from "../roadway";
import { BUS, WHITE_CAR } from "../vehicles";

/**
 * Ticket 489, copied from its photo: a two-way town street. The bus leaves its marked stop round the white car, which
 * stands on the same side facing it and wants to cross to the other half of the street.
 */
export default roadway({
  lane: 112,
  oncoming: 1,
  ours: 1,
  centreY: 260,
  centre: "dashed",
  dash: "36 20",
  scale: 0.75,
  trees: [
    [70, 105, 24],
    [260, 108, 22],
    [450, 104, 24],
    [640, 108, 22],
    [830, 104, 24],
    [80, 428, 26],
    [560, 430, 26],
    [760, 428, 24],
    [940, 430, 26],
  ],
  objects: (
    <>
      <Shelter x={190} y={396} />
      <BusStopSign x={142} y={424} />
    </>
  ),
  vehicles: [
    {
      id: "bus",
      ...BUS,
      x: 250,
      y: 338,
      parked: true,
      shifts: [[256, 500, 286]],
      speed: 165,
      blinker: "left",
      go: 0.5,
      label: { ka: "ავტობუსი", en: "Bus", ru: "Автобус" },
      caption: {
        ka: "დასახლებულ პუნქტში გაჩერებიდან გამომავალ ავტობუსს სხვები გზას უთმობენ.",
        en: "In a settlement everyone gives way to a route bus leaving its stop.",
        ru: "В населённом пункте автобусу, который отъезжает от остановки, уступают дорогу.",
      },
    },
    {
      id: "white",
      ...WHITE_CAR,
      x: 715,
      y: 342,
      oncoming: true,
      parked: true,
      shifts: [[700, 380, 204]],
      speed: 165,
      blinker: "right",
      go: 5,
      label: { ka: "მსუბუქი", en: "Car", ru: "Легковой" },
      caption: {
        ka: "მსუბუქი ავტობუსს ელოდება და მხოლოდ მის შემდეგ იწყებს მოძრაობას.",
        en: "The car waits for the bus and moves off only after it.",
        ru: "Легковой ждёт автобус и трогается только после него.",
      },
    },
  ],
});
