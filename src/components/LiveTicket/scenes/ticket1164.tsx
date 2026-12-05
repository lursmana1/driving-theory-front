import { OnlySign } from "../art";
import { SideRoad } from "../crossings";
import { crossroad, Sign } from "../crossroad";
import { NoEntrySign } from "../placesF";
import { GREY_CAR } from "../vehicles";

/**
 * Ticket 1164, copied from its photo: our road ends at another one, with "give way" and the sign "right or left"; the street on the far side
 * has "no entry". The same car shows both directions.
 */
export default crossroad({
  lanes: [84, 88],
  scale: 0.8,
  centreY: 210,
  arms: {
    e: { centre: "solid", crosswalk: true },
    s: { centre: "solid", crosswalk: true },
    w: { centre: "solid" },
  },
  buildings: [[420, 0, 586, 70]],
  trees: [
    [60, 60, 30],
    [480, 94, 20],
    [600, 94, 20],
    [720, 94, 20],
    [840, 94, 20],
    [300, 400, 34],
    [110, 450, 36],
    [900, 420, 40],
  ],
  surface: (
    <>
      <SideRoad x={230} edge={122} width={92} up kerb />
      <NoEntrySign x={330} y={72} />
      <g transform="translate(690 392) scale(1.3)">
        <Sign type="giveWay" x={0} y={0} />
      </g>
      <g transform="translate(690 466) scale(1.6)">
        <OnlySign x={0} y={0} way="leftRight" />
      </g>
    </>
  ),
  vehicles: [
    {
      id: "left",
      ...GREY_CAR,
      copyOf: "left",
      from: "s",
      to: "w",
      go: 1.8,
      mark: "go",
      label: { ka: "მარცხნივ (A)", en: "Left (A)", ru: "Налево (A)" },
      caption: {
        ka: "A: ნიშანზე ორი ისარია, მარცხნივ და მარჯვნივ: მარცხნივ მოხვევა შეგიძლია.",
        en: "A: the sign has two arrows, left and right: you may turn left.",
        ru: "A: на знаке две стрелки, налево и направо: налево повернуть можно.",
      },
    },
    {
      id: "right",
      ...GREY_CAR,
      copyOf: "left",
      from: "s",
      to: "e",
      go: 5.6,
      mark: "go",
      label: { ka: "მარჯვნივ (B)", en: "Right (B)", ru: "Направо (B)" },
      caption: {
        ka: "B: მეორე ისარი მარჯვნივ მოხვევის ნებას გრთავს.",
        en: "B: the second arrow lets you turn right.",
        ru: "B: вторая стрелка разрешает поворот направо.",
      },
    },
  ],
});
