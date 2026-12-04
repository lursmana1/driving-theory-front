import { GREEN_TRACTOR } from "../farm";
import { Motorway, MotorwaySign } from "../placesC";
import { LaneArrow } from "../roadside";
import { roadway } from "../roadway";
import { truck, WHITE_CAR } from "../vehicles";

/**
 * Ticket 230, copied from its photo: three lanes of a motorway. The tractor may not be there at all, the long lorry
 * may not use the third lane; the white car overtakes in the second one.
 */
export default roadway({
  lane: 76,
  oncoming: 0,
  ours: 3,
  centreY: 136,
  country: true,
  scale: 0.66,
  trees: [[90, 480, 30], [330, 494, 34], [560, 478, 28], [900, 486, 34]],
  surface: <Motorway top={136} bottom={364} />,
  objects: (
    <>
      <LaneArrow x={560} y={174} />
      <LaneArrow x={560} y={250} />
      <LaneArrow x={460} y={326} />
      <MotorwaySign x={205} y={464} />
    </>
  ),
  vehicles: [
    {
      id: "tractor",
      ...GREEN_TRACTOR,
      x: 680,
      y: 326,
      stays: true,
      go: 0,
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
      ...truck({ cab: "#c8323a", bed: "#a9b0b7", inside: "#bcc3ca", box: true }),
      x: 130,
      y: 174,
      shifts: [[180, 470, 250]],
      forbidden: [],
      blinker: "right",
      go: 3.4,
      mark: "stop",
      label: { ka: "სატვირთო", en: "Lorry", ru: "Грузовик" },
      caption: {
        ka: "სატვირთოს მეორე ზოლის იქით მოძრაობა ეკრძალება: მარჯვნივ უნდა გადავიდეს.",
        en: "The lorry may not drive beyond the second lane: it has to move to the right.",
        ru: "Грузовику нельзя ехать дальше второй полосы: он должен перестроиться вправо.",
      },
    },
    {
      id: "white",
      ...WHITE_CAR,
      x: 200,
      y: 326,
      speed: 200,
      shifts: [[250, 530, 250]],
      blinker: "left",
      go: 7,
      mark: "go",
      label: { ka: "თეთრი", en: "White", ru: "Белый" },
      caption: {
        ka: "თეთრი მეორე ზოლით უსწრებს: ეს ნებადართულია.",
        en: "The white car overtakes in the second lane, which is allowed.",
        ru: "Белый обгоняет по второй полосе: это разрешено.",
      },
    },
  ],
});
