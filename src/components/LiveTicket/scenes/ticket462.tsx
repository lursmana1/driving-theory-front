import { withPace } from "../placesH";
import { BusStopSign } from "../roadside";
import { roadway } from "../roadway";
import { GREY_CAR, VAN } from "../vehicles";

const COBBLES = "#6d7681";

/** Ticket 462, copied from its photo: a cobbled street in a town. The route minibus leaves its bay, the grey car comes up behind it. */
const scene = roadway({
  lane: 92,
  oncoming: 1,
  ours: 1,
  centreY: 196,
  scale: 0.72,
  surface: (
    <>
      <path d="M350 284L420 352H660L770 284Z" fill={COBBLES} stroke="#b4bcc5" strokeWidth={7} strokeLinejoin="round" />
      <path d="M-10 196H1016" stroke={COBBLES} strokeWidth={178} />
      <path d="M0 122H1006M0 144H1006M0 166H1006M0 218H1006M0 240H1006M0 262H1006M372 290H750M400 312H712M424 334H680" stroke="#59626d" strokeWidth={2} strokeDasharray="18 5" />
    </>
  ),
  markings: <path d="M0 196H1006" strokeDasharray="120 12" />,
  objects: <BusStopSign x={400} y={404} />,
  grass: [
    [0, 50, 1006, 50],
    [0, 296, 340, 70],
    [790, 296, 216, 70],
  ],
  trees: [
    [60, 74, 24],
    [210, 74, 24],
    [360, 74, 24],
    [510, 74, 24],
    [660, 74, 24],
    [810, 74, 24],
    [950, 74, 24],
    [60, 334, 26],
    [180, 334, 26],
    [300, 334, 26],
    [850, 334, 26],
    [960, 334, 26],
    [480, 440, 32],
    [600, 450, 30],
  ],
  vehicles: [
    {
      id: "bus",
      ...VAN,
      x: 530,
      y: 316,
      parked: true,
      shifts: [[540, 840, 242]],
      speed: 125,
      blinker: "left",
      go: 1.2,
      still: 2.8,
      label: { ka: "სამარშრუტო", en: "Minibus", ru: "Маршрутка" },
      caption: {
        ka: "დასახლებულ პუნქტში სამარშრუტო გაატარე: შეანელე და, თუ საჭიროა, გაჩერდი.",
        en: "In a built-up area let the route minibus out: slow down and stop if necessary.",
        ru: "В населённом пункте пропусти маршрутку: снизь скорость и при необходимости остановись.",
      },
    },
    {
      id: "car",
      ...GREY_CAR,
      x: 120,
      y: 242,
      go: 4.6,
      label: { ka: "მსუბუქი", en: "Car", ru: "Легковой" },
      caption: {
        ka: "სამარშრუტო უკვე გზაზეა, ამიტომ მსუბუქი მოძრაობას განაგრძობს.",
        en: "The minibus is on the road now, so the car goes on.",
        ru: "Маршрутка уже на дороге, поэтому легковой едет дальше.",
      },
    },
  ],
});

// it brakes for the minibus, crawls, and goes on behind it
export default withPace(scene, "car", (total) => [
  { t: 0, d: 0, v: 150 },
  { t: 2.4, d: 222, v: 35 },
  { t: 4.6, d: 299, v: 35 },
  { t: 6, d: 408, v: 120 },
  { t: 6 + (2 * (total - 408)) / 310, d: total, v: 190 },
]);
