import { SteepAscentSign, WarningTriangle } from "../roadside";
import { roadway } from "../roadway";
import { BLUE_CAR, BUS, truck } from "../vehicles";

/**
 * Ticket 313, copied from its photo: a steep country road that climbs away from us (to the right here). A bus stands in
 * our lane behind a warning triangle; the truck goes round it uphill, the blue car comes downhill.
 */
export default roadway({
  lane: 80,
  oncoming: 1,
  ours: 1,
  centreY: 271,
  centre: "dashed",
  country: true,
  scale: 0.66,
  trees: [
    [50, 60, 40],
    [140, 110, 34],
    [225, 45, 38],
    [330, 100, 40],
    [440, 50, 36],
    [535, 108, 32],
    [630, 45, 40],
    [740, 100, 38],
    [845, 50, 36],
    [945, 105, 38],
    [60, 450, 36],
    [330, 440, 34],
    [420, 500, 40],
    [530, 435, 34],
    [630, 495, 38],
    [745, 440, 36],
    [850, 500, 40],
    [950, 435, 34],
  ],
  objects: (
    <>
      <g transform="translate(540 324) scale(0.66)">{BUS.art}</g>
      <WarningTriangle x={400} y={324} />
      <SteepAscentSign x={200} y={460} />
    </>
  ),
  vehicles: [
    {
      id: "truck",
      ...truck({ cab: "#3b4047", bed: "#4b5058", inside: "#33373d" }),
      x: 84,
      y: 315,
      shifts: [
        [90, 310, 258],
        [625, 845, 315],
      ],
      speed: 165,
      blinker: "left",
      go: 0,
      label: { ka: "სატვირთო", en: "Truck", ru: "Грузовик" },
      caption: {
        ka: "ციცაბო გზაზე უპირატესობა აღმართზე მიმავალ სატვირთოს აქვს.",
        en: "Passing is difficult on this steep road: the truck going uphill has priority.",
        ru: "На крутой дороге трудно разъехаться: преимущество у грузовика, он едет на подъём.",
      },
    },
    {
      id: "blue",
      ...BLUE_CAR,
      x: 950,
      y: 231,
      oncoming: true,
      go: 5.5,
      label: { ka: "მსუბუქი", en: "Car", ru: "Легковой" },
      caption: {
        ka: "მსუბუქი დაღმართზე მოდის, ამიტომ გაჩერდა და სატვირთოს გზა დაუთმო.",
        en: "The car is coming downhill, so it stopped and gave way to the truck.",
        ru: "Легковой едет на спуск, поэтому остановился и уступил грузовику.",
      },
    },
  ],
});
