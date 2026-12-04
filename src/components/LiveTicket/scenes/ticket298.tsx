import { treeRow } from "../placesC";
import { NoOvertakingSign } from "../roadside";
import { roadway } from "../roadway";
import { GREY_CAR, MOTORCYCLE } from "../vehicles";

/** Ticket 298, copied from its photo: behind the no-overtaking sign the car passes a motorcycle inside its own lane. */
export default roadway({
  lane: 104,
  oncoming: 1,
  ours: 1,
  centreY: 250,
  centre: "dashed",
  country: true,
  scale: 0.72,
  trees: [...treeRow(64), ...treeRow(485, 200)],
  objects: <NoOvertakingSign x={110} y={450} />,
  vehicles: [
    {
      id: "grey",
      ...GREY_CAR,
      x: 130,
      y: 281,
      cruise: 100,
      speed: 230,
      blinker: "left",
      go: 0.5,
      still: 2.1,
      mark: "go",
      label: { ka: "მსუბუქი", en: "Car", ru: "Легковой" },
      caption: {
        ka: "მოტოციკლის გასწრება აქაც შეიძლება, თუ საპირისპირო ზოლზე არ გადახვალ.",
        en: "A motorcycle may be overtaken even here, without entering the oncoming lane.",
        ru: "Не выезжая на встречную полосу, мотоцикл можно обогнать и здесь.",
      },
    },
    { id: "motorcycle", ...MOTORCYCLE, x: 400, y: 328, traffic: true, cruise: 65, speed: 170, go: 4 },
  ],
});
