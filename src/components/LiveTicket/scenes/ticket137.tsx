import { ART } from "../art";
import { crossroad } from "../crossroad";
import { SIDECAR, TRAM, WHITE_CAR } from "../vehicles";

/**
 * Ticket 137, copied from its photo: a paved street with two tram tracks. The white car leaves the road to the left, into
 * a yard, so it gives way to the oncoming motorcycle and to the tram that drives beside it.
 */
export default crossroad({
  lanes: [62, 50],
  scale: 0.74,
  arms: {
    n: { in: 2, out: 2, dividers: "solid" },
    s: { in: 2, out: 2, dividers: "solid" },
    e: {},
  },
  // not a junction: the car leaves over the pavement, through a paved gap
  surface: (
    <>
      <path d="M624 200H1010V342H624Z" fill={ART.pavement} />
      <path d="M624 262H1010V330H624Z" fill={ART.kerb} />
      <path d="M627 200V342" stroke={ART.kerb} strokeWidth={7} />
    </>
  ),
  rails: [{ from: "s", to: "n" }],
  buildings: [
    [740, 0, 266, 190],
    [740, 350, 266, 192],
  ],
  grass: [[0, 0, 300, 542]],
  trees: [
    [90, 70, 36],
    [210, 130, 32],
    [80, 230, 34],
    [220, 310, 36],
    [100, 400, 32],
    [230, 480, 34],
    [690, 60, 24],
    [690, 150, 22],
    [690, 400, 24],
    [690, 490, 22],
  ],
  vehicles: [
    {
      id: "tram",
      ...TRAM,
      from: "n",
      to: "s",
      go: 0,
      label: { ka: "ტრამვაი, მოტოციკლი", en: "Tram, motorcycle", ru: "Трамвай, мотоцикл" },
      caption: {
        ka: "ტრამვაი და შემხვედრი მოტოციკლი პირდაპირ მიდიან, ამიტომ ჯერ ისინი გადიან.",
        en: "The tram and the oncoming motorcycle go straight on, so they go first.",
        ru: "Трамвай и встречный мотоцикл едут прямо, поэтому они едут первыми.",
      },
    },
    {
      id: "moto",
      ...SIDECAR,
      from: "s",
      to: "n",
      lane: 2,
      toLane: 2,
      go: 0,
    },
    {
      id: "white",
      ...WHITE_CAR,
      from: "n",
      to: "e",
      lane: 2,
      go: 3,
      label: { ka: "თეთრი", en: "White", ru: "Белый" },
      caption: {
        ka: "თეთრი გზიდან მარცხნივ უხვევს, ამიტომ შემხვედრსაც უთმობს და ტრამვაისაც.",
        en: "The white car turns left off the road, so it gives way to the oncoming motorcycle and to the tram.",
        ru: "Белый съезжает с дороги налево, поэтому уступает и встречному, и трамваю.",
      },
    },
  ],
});
