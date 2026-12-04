import { ART } from "../art";
import { crossroad } from "../crossroad";
import { LaneSigns, UpArrow } from "../placesD";
import { GREY_CAR, truck } from "../vehicles";

/** Ticket 798, copied from its photo: the signs over our three lanes say where each lane leads; the left one only straight on. */
export default crossroad({
  lanes: [58, 64],
  scale: 0.66,
  centreY: 230,
  arms: {
    n: { in: 3, out: 3, centre: "double", crosswalk: true },
    e: {},
    s: { in: 3, out: 3, centre: "double", dividers: "none", crosswalk: true, light: "green" },
    w: { crosswalk: true },
  },
  buildings: [[810, 0, 196, 130]],
  trees: [
    [60, 60, 34],
    [170, 80, 34],
    [270, 50, 32],
    [720, 60, 30],
    [60, 400, 34],
    [170, 440, 34],
    [270, 400, 30],
    [60, 510, 30],
  ],
  surface: (
    <>
      <path d="M561 362V542M619 362V542" stroke={ART.marking} strokeWidth={5} />
      <path d="M445 362V542M387 362V542" stroke={ART.marking} strokeWidth={5} strokeDasharray="30 22" />
      <UpArrow x={590} y={430} />
      <LaneSigns x={790} y={430} ways={["up", "up", "loop"]} />
    </>
  ),
  vehicles: [
    {
      id: "truck",
      ...truck({ cab: "#c8323a", bed: "#a4adb6", inside: "#8b949d", box: true }),
      from: "s",
      to: "e",
      lane: 3,
      numberRight: true,
      go: 0,
      mark: "go",
      label: { ka: "სატვირთო", en: "Truck", ru: "Грузовик" },
      caption: {
        ka: "სატვირთოს ზოლის ნიშანზე ისარი მარჯვნივაცაა, ამიტომ მას მოხვევა შეუძლია.",
        en: "The sign over the truck's lane also has an arrow to the right, so it may turn.",
        ru: "На знаке над полосой грузовика есть и стрелка направо, поэтому ему можно повернуть.",
      },
    },
    {
      id: "car",
      ...GREY_CAR,
      from: "s",
      to: "w",
      stays: true,
      go: 3.4,
      mark: "stop",
      label: { ka: "მსუბუქი", en: "Car", ru: "Легковой" },
      caption: {
        ka: "მსუბუქის ზოლიდან მხოლოდ პირდაპირ მიდიან, ამიტომ მარცხნივ მოხვევა ეკრძალება.",
        en: "From the car's lane you may only go straight on, so it may not turn left.",
        ru: "С полосы легкового можно только прямо, поэтому повернуть налево ему нельзя.",
      },
    },
  ],
});
