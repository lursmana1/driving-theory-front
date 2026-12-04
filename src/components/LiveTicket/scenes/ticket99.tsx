import { ART } from "../art";
import { roadway } from "../roadway";
import { MOPED, RED_CAR } from "../vehicles";
import { Driveway, FuelStation } from "../yards";

/**
 * Ticket 99, copied from its photo: the red car comes out of the petrol station on the right and turns right, the moped
 * drives along the road in the narrow right lane.
 */
export default roadway({
  lane: 160,
  oncoming: 1,
  ours: 1,
  centreY: 206,
  centre: "double",
  scale: 0.8,
  grass: [
    [0, 0, 1006, 26],
    [0, 400, 510, 142],
  ],
  trees: [
    [50, 450, 32],
    [140, 490, 36],
    [235, 440, 30],
    [330, 495, 36],
    [425, 450, 30],
  ],
  surface: (
    <>
      <path d="M530 426H1016V552H530Z" fill={ART.road} stroke={ART.kerb} strokeWidth={6} />
      <Driveway x={530} y={366} width={210} depth={60} />
    </>
  ),
  markings: <path d="M6 290H1006" strokeDasharray="20 22" />,
  objects: <FuelStation x={750} y={436} />,
  vehicles: [
    {
      id: "moped",
      ...MOPED,
      x: 170,
      y: 328,
      speed: 170,
      leaving: 200,
      go: 0,
      label: { ka: "მოპედი", en: "Moped", ru: "Мопед" },
      caption: {
        ka: "მოპედი უკვე გზაზე მოძრაობს, ამიტომ უპირატესობა მას აქვს.",
        en: "The moped is already driving on the road, so it has priority.",
        ru: "Мопед уже движется по дороге, поэтому преимущество у него.",
      },
    },
    {
      id: "car",
      ...RED_CAR,
      x: 625,
      y: 432,
      heading: -90,
      moves: [42, [64, 90]],
      speed: 115,
      blinker: "right",
      go: 3.8,
      label: { ka: "მსუბუქი", en: "Car", ru: "Легковой" },
      caption: {
        ka: "მსუბუქი ავტოგასამართი სადგურიდან გამოდის, ამიტომ გზაზე მოძრავს უთმობს.",
        en: "The car is leaving the petrol station, so it gives way to road traffic.",
        ru: "Легковой выезжает с автозаправки, поэтому уступает тем, кто едет по дороге.",
      },
    },
  ],
});
