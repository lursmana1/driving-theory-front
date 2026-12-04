import { GREEN_TRACTOR } from "../farm";
import { SpeedTag } from "../lorries";
import { NoOvertakingSign } from "../roadside";
import { roadway } from "../roadway";
import { GREY_CAR } from "../vehicles";
import { DividedRoadTop } from "../yards";

/**
 * Ticket 275, copied from its photo: the tractor drives in the left lane of a divided road. The car may not pass it
 * on the right, because the tractor is not turning left.
 */
export default roadway({
  lane: 72,
  oncoming: 0,
  ours: 2,
  centreY: 150,
  country: true,
  scale: 0.66,
  trees: [
    [60, 479, 30],
    [164, 476, 31],
    [268, 490, 40],
    [377, 473, 34],
    [504, 499, 36],
    [860, 501, 39],
  ],
  objects: (
    <>
      <DividedRoadTop y={150} />
      <NoOvertakingSign x={730} y={410} />
    </>
  ),
  vehicles: [
    {
      id: "car",
      ...GREY_CAR,
      x: 165,
      y: 186,
      follows: "tractor",
      closing: 40,
      numberRight: true,
      forbidden: [[170, 422, 258], [560, 812, 186]],
      go: 0,
      still: 0.3,
      mark: "stop",
      label: { ka: "მსუბუქი", en: "Car", ru: "Легковой" },
      caption: {
        ka: "მარჯვნიდან გასწრება აკრძალულია, რადგან ტრაქტორი მარცხნივ არ უხვევს.",
        en: "Overtaking on the right is forbidden, because the tractor is not turning left.",
        ru: "Обгонять справа запрещено, потому что трактор не поворачивает налево.",
      },
    },
    {
      id: "tractor",
      art: (
        <>
          {GREEN_TRACTOR.art}
          <SpeedTag text="30 km/h" y={-54} />
        </>
      ),
      size: GREEN_TRACTOR.size,
      x: 400,
      y: 186,
      traffic: true,
      cruise: 125,
      speed: 125,
      leaving: 125,
      go: 0,
    },
  ],
});
