import { Motorway, MotorwaySign, tagged, treeRow } from "../placesC";
import { roadway } from "../roadway";
import { MOPED, truck, WHITE_CAR } from "../vehicles";

/** Ticket 457, copied from its photo: a motorway with a lorry over 3.5 t in the third lane, a car in the second and a moped on the right. */
export default roadway({
  lane: 76,
  oncoming: 0,
  ours: 3,
  centreY: 136,
  country: true,
  scale: 0.68,
  trees: treeRow(490, 420),
  surface: <Motorway top={136} bottom={364} />,
  objects: <MotorwaySign x={330} y={464} />,
  vehicles: [
    {
      id: "car",
      ...WHITE_CAR,
      x: 170,
      y: 250,
      speed: 210,
      numberRight: true,
      go: 0,
      mark: "go",
      label: { ka: "მსუბუქი", en: "Car", ru: "Легковой" },
      caption: {
        ka: "მსუბუქ ავტომობილს შუა ზოლში მოძრაობა არ ეკრძალება.",
        en: "The car may drive in the middle lane.",
        ru: "Легковому автомобилю ехать по средней полосе не запрещено.",
      },
    },
    {
      id: "moped",
      ...MOPED,
      x: 660,
      y: 342,
      stays: true,
      go: 3.4,
      mark: "stop",
      label: { ka: "მოპედი", en: "Moped", ru: "Мопед" },
      caption: {
        ka: "ავტომაგისტრალზე მოპედის მოძრაობა აკრძალულია.",
        en: "Mopeds are not allowed on a motorway.",
        ru: "На автомагистрали движение мопеда запрещено.",
      },
    },
    {
      id: "lorry",
      ...tagged(truck({ cab: "#dfe4e9", bed: "#8f969e", inside: "#a9b0b7", box: true }), "> 3.5 t"),
      x: 400,
      y: 174,
      shifts: [[450, 740, 250]],
      forbidden: [],
      blinker: "right",
      go: 6.8,
      mark: "stop",
      label: { ka: "სატვირთო", en: "Lorry", ru: "Грузовик" },
      caption: {
        ka: "3,5 ტონაზე მძიმე სატვირთოს მეორე ზოლის იქით მოძრაობა ეკრძალება.",
        en: "A lorry over 3.5 tonnes may not drive beyond the second lane.",
        ru: "Грузовику тяжелее 3,5 тонны нельзя ехать дальше второй полосы.",
      },
    },
  ],
});
