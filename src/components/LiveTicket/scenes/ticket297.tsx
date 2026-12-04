import { NoLorryOvertakingSign, treeRow } from "../placesC";
import { Guardrail, MotorVehiclesSign } from "../roadside";
import { roadway } from "../roadway";
import { GREY_CAR, MOPED, truck } from "../vehicles";

/** Ticket 297, copied from its photo: a road for motor vehicles (5.3) where lorries may not overtake (3.22). */
export default roadway({
  lane: 78,
  centreY: 190,
  oncoming: 1,
  ours: 2,
  centre: "solid",
  country: true,
  scale: 0.66,
  trees: [...treeRow(34), ...treeRow(490, 260)],
  objects: (
    <>
      <Guardrail x={0} y={78} width={1006} />
      <Guardrail x={0} y={382} width={1006} />
      <MotorVehiclesSign x={70} y={460} />
      <NoLorryOvertakingSign x={170} y={460} />
    </>
  ),
  vehicles: [
    {
      id: "car",
      ...GREY_CAR,
      x: 460,
      y: 307,
      speed: 180,
      shifts: [[480, 765, 229]],
      blinker: "left",
      go: 0.4,
      mark: "go",
      label: { ka: "მსუბუქი (B)", en: "Car (B)", ru: "Легковой (B)" },
      caption: {
        ka: "მსუბუქ ავტომობილს ამ გზაზე არც მოძრაობა ეკრძალება, არც გასწრება.",
        en: "The car may use this road and may overtake on it.",
        ru: "Легковому автомобилю здесь можно и ехать, и обгонять.",
      },
    },
    {
      id: "moped",
      ...MOPED,
      x: 870,
      y: 322,
      stays: true,
      go: 4.2,
      mark: "stop",
      label: { ka: "მოპედი", en: "Moped", ru: "Мопед" },
      caption: {
        ka: "ეს საავტომობილო გზაა: მოპედის მოძრაობა აქ აკრძალულია.",
        en: "This is a road for motor vehicles: mopeds are not allowed here.",
        ru: "Это дорога для автомобилей: движение мопеда здесь запрещено.",
      },
    },
    {
      id: "lorry",
      ...truck({ cab: "#2f6fc4", bed: "#5a5f66", inside: "#4b5056" }),
      x: 180,
      y: 307,
      stays: true,
      forbidden: [[230, 515, 229], [690, 975, 307]],
      go: 7.8,
      mark: "stop",
      label: { ka: "სატვირთო (C)", en: "Lorry (C)", ru: "Грузовик (C)" },
      caption: {
        ka: "ნიშანი სატვირთოს გასწრებას უკრძალავს.",
        en: "The sign forbids lorries to overtake.",
        ru: "Знак запрещает грузовику обгонять.",
      },
    },
  ],
});
