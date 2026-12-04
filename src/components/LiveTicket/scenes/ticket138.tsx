import { ART } from "../art";
import { crossroad } from "../crossroad";
import { BusAgainstTrafficSign } from "../placesC";
import { BUS, WHITE_CAR } from "../vehicles";

/** Ticket 138, copied from its photo: on the road we meet only buses may drive to the left, everyone else drives to the right. */
export default crossroad({
  lanes: [96, 60],
  centreY: 196,
  scale: 0.66,
  arms: {
    n: { centre: "solid", crosswalk: true, stop: "line", light: "green" },
    e: { in: 1, out: 2, centre: "solid", crosswalk: true },
    s: { centre: "solid", crosswalk: true, stop: "line", light: "green", sign: "main" },
    w: { in: 2, out: 1, centre: "solid", crosswalk: true },
  },
  buildings: [[20, 20, 330, 90], [660, 20, 320, 90], [20, 360, 330, 150], [780, 360, 210, 150]],
  surface: (
    <>
      {/* the bus lane */}
      <rect y={136} width={1006} height={60} fill={ART.signYellow} opacity={0.16} />
      <BusAgainstTrafficSign x={702} y={440} />
    </>
  ),
  vehicles: [
    {
      id: "bus",
      ...BUS,
      from: "s",
      to: "w",
      go: 0.6,
      mark: "go",
      label: { ka: "ავტობუსი", en: "Bus", ru: "Автобус" },
      caption: {
        ka: "მარცხნივ სამარშრუტო ტრანსპორტის ზოლია: ავტობუსს იქ მოძრაობა შეუძლია.",
        en: "To the left there is a lane for public transport: the bus may use it.",
        ru: "Налево ведёт полоса маршрутного транспорта: автобусу по ней можно.",
      },
    },
    {
      id: "car",
      ...WHITE_CAR,
      from: "n",
      to: "w",
      stays: true,
      go: 5,
      mark: "stop",
      label: { ka: "მსუბუქი", en: "Car", ru: "Легковой" },
      caption: {
        ka: "ამ ზოლზე სხვა სატრანსპორტო საშუალებების მოძრაობა აკრძალულია.",
        en: "Other vehicles are not allowed in this lane.",
        ru: "Другим транспортным средствам по этой полосе ехать запрещено.",
      },
    },
  ],
});
