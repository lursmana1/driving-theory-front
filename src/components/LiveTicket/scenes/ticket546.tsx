import { GREEN_TRACTOR } from "../farm";
import { GREEN_VAN, SpeedTag, TowRope } from "../lorries";
import { Guardrail } from "../roadside";
import { roadway } from "../roadway";
import { truck } from "../vehicles";

/**
 * Ticket 546, copied from its photo: the tractor drives at 50 km/h, but may do 40. The truck tows the green car, so
 * 50 is its limit, and it could only overtake such a tractor by driving faster.
 */
export default roadway({
  lane: 78,
  centreY: 190,
  oncoming: 1,
  ours: 2,
  centre: "solid",
  country: true,
  scale: 0.68,
  trees: [
    [50, 40, 33],
    [171, 45, 33],
    [303, 51, 32],
    [414, 50, 31],
    [536, 59, 32],
    [668, 42, 29],
    [773, 51, 34],
    [891, 55, 27],
    [50, 468, 33],
    [158, 482, 31],
    [285, 474, 34],
    [391, 485, 40],
    [510, 497, 36],
    [626, 495, 36],
    [740, 490, 38],
    [868, 503, 30],
  ],
  objects: (
    <>
      <Guardrail x={560} y={388} width={460} />
      <Guardrail x={560} y={80} width={460} />
    </>
  ),
  vehicles: [
    {
      id: "tractor",
      art: (
        <>
          {GREEN_TRACTOR.art}
          <SpeedTag text="50 km/h" />
        </>
      ),
      size: GREEN_TRACTOR.size,
      x: 460,
      y: 307,
      cruise: 112,
      speed: 112,
      leaving: 112,
      forbidden: [],
      go: 0,
      still: 0.3,
      mark: "stop",
      label: { ka: "ტრაქტორი", en: "Tractor", ru: "Трактор" },
      caption: {
        ka: "ტრაქტორს 40 კმ/სთ-ზე სწრაფად მოძრაობა ეკრძალება, ის კი 50-ით მიდის.",
        en: "A tractor may not go faster than 40 km/h, and this one is doing 50.",
        ru: "Трактору нельзя ехать быстрее 40 км/ч, а этот едет 50.",
      },
    },
    {
      id: "truck",
      ...truck({ cab: "#7fa8d8", bed: "#5a5f66", inside: "#4b5056" }),
      x: 260,
      y: 307,
      follows: "tractor",
      forbidden: [[265, 537, 229], [740, 1012, 307]],
      go: 2.2,
      still: 2.4,
      mark: "stop",
      label: { ka: "სატვირთო", en: "Truck", ru: "Грузовик" },
      caption: {
        ka: "ბუქსირებისას ზღვარი 50 კმ/სთ-ია, ამ სიჩქარით კი სატვირთო ტრაქტორს ვერ გაუსწრებს.",
        en: "The towing limit is 50 km/h, and at that speed the truck cannot pass the tractor.",
        ru: "При буксировке предел 50 км/ч, а с такой скоростью грузовик трактор не обгонит.",
      },
    },
    {
      id: "towed",
      art: (
        <>
          <TowRope from={60} length={58} />
          {GREEN_VAN.art}
        </>
      ),
      size: GREEN_VAN.size,
      x: 108,
      y: 307,
      traffic: true,
      follows: "truck",
      go: 0,
    },
  ],
});
