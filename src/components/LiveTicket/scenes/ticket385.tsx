import { SideRoad } from "../crossings";
import { Sign } from "../crossroad";
import { BusStopSign, Person, Shelter, StopBox } from "../roadside";
import { roadway } from "../roadway";
import { BLACK_CAR } from "../vehicles";

/**
 * Ticket 385, copied from its photo: main road in a town; the car has passed the side road and stands at the bus stop behind
 * it. It may not reverse over the junction and drives on.
 */
export default roadway({
  lane: 90,
  oncoming: 1,
  ours: 1,
  centreY: 214,
  centre: "dashed",
  scale: 0.66,
  trees: [
    [80, 60, 34],
    [240, 60, 34],
    [400, 60, 34],
    [560, 60, 34],
    [720, 60, 34],
    [880, 60, 34],
    [900, 420, 34],
  ],
  surface: <SideRoad x={430} edge={304} width={120} kerb />,
  objects: (
    <>
      <Sign type="main" x={310} y={352} />
      <Sign type="giveWay" x={540} y={404} />
      <StopBox x={745} y={262} width={130} height={52} />
      <BusStopSign x={630} y={362} />
      <Shelter x={680} y={344} />
      <Person x={705} y={328} shirt="#2b2f36" />
      <Person x={735} y={328} shirt="#3d4450" />
    </>
  ),
  vehicles: [
    {
      id: "car",
      ...BLACK_CAR,
      x: 860,
      y: 262,
      wrongMoves: [{ back: [424, [150, -15], [150, 15]] }, [42, 90], 130],
      go: 3.2,
      still: 1.6,
      mark: "stop",
      label: { ka: "უკუსვლა", en: "Reversing", ru: "Задний ход" },
      caption: {
        ka: "გზაჯვარედინზე უკუსვლა აკრძალულია: თუ მოსახვევს გასცდი, გზა განაგრძე.",
        en: "Reversing at a junction is forbidden: if you miss your turn, drive on.",
        ru: "На перекрёстке задний ход запрещён: если проехал поворот, двигайся дальше.",
      },
    },
  ],
});
