import { BusStopSign, Shelter, StopBox } from "../roadside";
import { roadway } from "../roadway";
import { LIGHT_BLUE_CAR, VAN } from "../vehicles";

/**
 * Ticket 464, copied from its photo: a country road outside a settlement. The car passes the stop and pulls over in the
 * yellow box; the route minibus leaves the gravel bay after it.
 */
export default roadway({
  lane: 84,
  oncoming: 1,
  ours: 1,
  centreY: 240,
  centre: "solid",
  country: true,
  bay: [150, 590],
  scale: 0.8,
  trees: [
    [50, 50, 38],
    [150, 85, 34],
    [255, 45, 40],
    [370, 85, 36],
    [480, 45, 38],
    [600, 85, 34],
    [715, 48, 40],
    [830, 85, 36],
    [940, 45, 36],
    [700, 480, 36],
    [800, 455, 30],
  ],
  objects: (
    <>
      <path d="M120 324H1006V388H610L560 410H180Z" fill="#a89c80" />
      <Shelter x={270} y={420} tiled />
      <BusStopSign x={215} y={455} />
      <StopBox x={885} y={354} width={126} height={56} />
    </>
  ),
  vehicles: [
    {
      id: "car",
      ...LIGHT_BLUE_CAR,
      x: 140,
      y: 282,
      shifts: [[540, 800, 354]],
      pause: { x: 885, until: 7 },
      speed: 190,
      blinker: "right",
      go: 0,
      label: { ka: "მსუბუქი", en: "Car", ru: "Легковой" },
      caption: {
        ka: "დაუსახლებელ პუნქტში სამარშრუტოს უპირატესობა არ აქვს: ჯერ მსუბუქი გადის.",
        en: "Outside settlements the route minibus has no priority: the car goes first.",
        ru: "Вне населённого пункта у маршрутки нет преимущества: сначала едет легковой.",
      },
    },
    {
      id: "bus",
      ...VAN,
      x: 340,
      y: 368,
      parked: true,
      shifts: [[350, 650, 276]],
      speed: 165,
      blinker: "left",
      go: 3.6,
      label: { ka: "სამარშრუტო", en: "Minibus", ru: "Маршрутка" },
      caption: {
        ka: "სამარშრუტო გაჩერებიდან გამოდის: ჯერ გზას უთმობს, მერე იწყებს მოძრაობას.",
        en: "The minibus is leaving its stop: it gives way first and only then moves off.",
        ru: "Маршрутка отъезжает от остановки: сначала уступает дорогу, потом трогается.",
      },
    },
  ],
});
