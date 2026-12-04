import { Car } from "../art";
import { TowRope } from "../lorries";
import { WeightSign, withTowed } from "../placesD";
import { SteepAscentSign } from "../roadside";
import { roadway } from "../roadway";
import { RED_CAR, truck } from "../vehicles";

/**
 * Ticket 545, copied from its photo (its gentle bend left out): three lanes, the red car overtakes in the middle one. The truck alone weighs
 * 7 t, and it tows a car as well.
 */
const scene = roadway({
  lane: 76,
  oncoming: 1,
  ours: 2,
  centreY: 172,
  centre: "dashed",
  country: true,
  scale: 0.68,
  trees: [
    [60, 20, 32],
    [200, 12, 34],
    [340, 24, 30],
    [490, 12, 34],
    [640, 22, 32],
    [790, 12, 34],
    [930, 22, 32],
    [70, 440, 34],
    [200, 480, 36],
    [320, 440, 32],
    [720, 440, 36],
    [840, 480, 36],
    [950, 435, 32],
  ],
  objects: (
    <>
      <SteepAscentSign x={470} y={442} percent={10} />
      <WeightSign x={596} y={444} />
    </>
  ),
  vehicles: [
    {
      id: "red",
      ...RED_CAR,
      x: 120,
      y: 286,
      speed: 190,
      shifts: [[135, 400, 210]],
      blinker: "left",
      go: 0,
      still: 2.2,
      mark: "go",
      label: { ka: "წითელი", en: "Red", ru: "Красный" },
      caption: {
        ka: "წითელი სატვირთოს შუა ზოლით უსწრებს: ეს ზოლი გასწრებისთვისაც გამოიყენება.",
        en: "The red car passes the truck in the middle lane, which is also for overtaking.",
        ru: "Красный обгоняет грузовик по средней полосе: она служит и для обгона.",
      },
    },
    {
      id: "truck",
      ...truck({ cab: "#2f6fc4" }),
      x: 730,
      y: 286,
      stays: true,
      numberRight: true,
      go: 4,
      mark: "stop",
      label: { ka: "სატვირთო", en: "Truck", ru: "Грузовик" },
      caption: {
        ka: "სატვირთო 7 ტონაა, ბუქსირებულ ავტომობილთან ერთად კი მეტი: ნიშანი ამას კრძალავს.",
        en: "The truck weighs 7 t, with the towed car even more: the sign forbids that.",
        ru: "Грузовик весит 7 т, а вместе с буксируемым авто больше: знак это запрещает.",
      },
    },
    {
      id: "towed",
      art: (
        <>
          <TowRope from={62} length={82} />
          <Car body="#e3e01c" roof="#c4c113" />
        </>
      ),
      size: [124, 52],
      x: 558,
      y: 286,
      stays: true,
      go: 4,
      traffic: true,
    },
  ],
});

export default withTowed(scene, "towed", "truck");
