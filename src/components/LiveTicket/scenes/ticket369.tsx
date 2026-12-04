import { Crosswalk, SideRoad } from "../crossings";
import { Sign } from "../crossroad";
import { GREEN_TRACTOR } from "../farm";
import { SpeedTag } from "../lorries";
import { Island, treeRow } from "../placesC";
import { roadway } from "../roadway";
import { BLACK_CAR } from "../vehicles";

/** Ticket 369, copied from its photo: safety islands on the middle line. The car behind the tractor comes towards us, so it drives to the left here. */
export default roadway({
  lane: 88,
  oncoming: 1,
  ours: 1,
  centreY: 271,
  scale: 0.66,
  grass: [[0, 0, 300, 100], [560, 0, 446, 100], [0, 450, 300, 92], [560, 450, 446, 92]],
  trees: [...treeRow(46, 0, 290), ...treeRow(46, 570), ...treeRow(500, 0, 290), ...treeRow(500, 570)],
  surface: (
    <>
      <SideRoad x={430} edge={183} width={150} up kerb />
      <SideRoad x={430} edge={359} width={150} kerb />
      <Crosswalk x={262} top={183} bottom={359} width={44} />
      <Crosswalk x={598} top={183} bottom={359} width={44} />
    </>
  ),
  markings: <path d="M0 271H220M640 271H1006" />,
  objects: (
    <>
      <Island x={255} y={271} length={76} />
      <Island x={598} y={271} length={76} />
      <Sign type="main" x={262} y={415} />
      <Sign type="main" x={598} y={130} />
    </>
  ),
  vehicles: [
    {
      id: "car",
      ...BLACK_CAR,
      x: 915,
      y: 227,
      oncoming: true,
      follows: "tractor",
      forbidden: [[910, 610, 315], [550, 250, 227]],
      go: 0,
      still: 0.5,
      mark: "stop",
      label: { ka: "მსუბუქი", en: "Car", ru: "Легковой" },
      caption: {
        ka: "გზის ღერძზე განლაგებულ კუნძულს მხოლოდ მარჯვენა მხრიდან უნდა შემოუარო.",
        en: "You may pass an island on the middle line only on its right side.",
        ru: "Островок на оси дороги можно объезжать только справа.",
      },
    },
    {
      id: "tractor",
      ...GREEN_TRACTOR,
      art: (
        <>
          {GREEN_TRACTOR.art}
          <g transform="rotate(180)">
            <SpeedTag text="25 km/h" y={-60} />
          </g>
        </>
      ),
      x: 770,
      y: 227,
      oncoming: true,
      traffic: true,
      cruise: 60,
      speed: 150,
      go: 3,
    },
  ],
});
