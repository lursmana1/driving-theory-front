import { GREEN_TRACTOR } from "../farm";
import { Motorway, MotorwaySign, tagged, treeRow } from "../placesC";
import { roadway } from "../roadway";
import { QUAD, truck } from "../vehicles";

/** Ticket 455, copied from its photo: the 10 m lorry in the third lane of a motorway, the quad in the second, the tractor in the first. */
export default roadway({
  lane: 76,
  oncoming: 0,
  ours: 3,
  centreY: 136,
  country: true,
  scale: 0.68,
  trees: treeRow(490, 280),
  surface: <Motorway top={136} bottom={364} />,
  objects: <MotorwaySign x={205} y={464} />,
  vehicles: [
    {
      id: "quad",
      ...QUAD,
      x: 330,
      y: 250,
      go: 0,
      mark: "go",
      label: { ka: "კვადროციკლი", en: "Quad", ru: "Квадроцикл" },
      caption: {
        ka: "კვადროციკლს ავტომაგისტრალზე მოძრაობა არ ეკრძალება.",
        en: "The quad is not banned from the motorway.",
        ru: "Квадроциклу движение по автомагистрали не запрещено.",
      },
    },
    {
      id: "tractor",
      ...GREEN_TRACTOR,
      x: 640,
      y: 326,
      stays: true,
      go: 3.4,
      mark: "stop",
      label: { ka: "ტრაქტორი", en: "Tractor", ru: "Трактор" },
      caption: {
        ka: "ავტომაგისტრალზე ტრაქტორის მოძრაობა საერთოდ აკრძალულია.",
        en: "Tractors are not allowed on a motorway at all.",
        ru: "На автомагистрали движение трактора вообще запрещено.",
      },
    },
    {
      id: "lorry",
      ...tagged(truck({ cab: "#dfe4e9", bed: "#8f969e", inside: "#a9b0b7", box: true }), "10 m"),
      x: 130,
      y: 174,
      shifts: [[180, 470, 250]],
      forbidden: [],
      blinker: "right",
      go: 6.8,
      mark: "stop",
      label: { ka: "სატვირთო", en: "Lorry", ru: "Грузовик" },
      caption: {
        ka: "სატვირთოს მეორე ზოლის იქით მოძრაობა ეკრძალება: მარჯვნივ უნდა გადავიდეს.",
        en: "The lorry may not drive beyond the second lane: it has to move to the right.",
        ru: "Грузовику нельзя ехать дальше второй полосы: он должен перестроиться вправо.",
      },
    },
  ],
});
