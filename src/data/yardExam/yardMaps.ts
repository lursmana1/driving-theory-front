/*
 * Our own plans of the exam yards, drawn like a yard seen from above: white markings on asphalt.
 * Where each marking runs was traced from driving schools' published yard schemes (emsi.ge, ritmi.ge; 2026-12-09)
 * over a coordinate grid and redrawn from scratch: no picture, logo or text of theirs is used.
 * Units are the plan's own (half the schemes' pixels, y grows down).
 */
import {
  circlePath,
  figureEightPath,
  treeRow,
  type PlanTree,
} from "@/utills/helpers/yardMapShapes";
import type { YardElementId } from "./yards";

/** A plain box in plan units. */
export type YardMapBox = { x: number; y: number; w: number; h: number };

/** A painted arrow: its tip and the direction it points, in degrees clockwise from "up". */
export type YardMapArrow = {
  x: number;
  y: number;
  angle: number;
  /** 1 = full size; smaller inside tight rings. */
  size?: number;
};

/** What a filled surface is; each kind has its own colour. */
export type YardMapFillKind =
  | "grass"
  | "pavement"
  | "pitch"
  | "building"
  | "plain"
  | "court"
  | "water"
  | "hatch";

type YardMapFill = { kind: YardMapFillKind; d: string };

/** One yard's plan. */
export type YardMap = {
  /** First y the plan shows (crops empty space above the yard); default 0. */
  top?: number;
  width: number;
  height: number;
  /** Asphalt outline (SVG path). */
  ground: string;
  /** Surfaces drawn over the asphalt, in this order (even-odd: a second outline inside cuts a hole). */
  fills: YardMapFill[];
  trees: PlanTree[];
  /** Painted lines as SVG paths, by line style. */
  solid: string[];
  dashed: string[];
  dotted: string[];
  arrows: YardMapArrow[];
  /** Where the drive starts, when the scheme marks it. */
  start?: { x: number; y: number; rx: number; ry: number };
  /** The area each element covers; its number badge sits at the box's top-left corner. */
  elements: Record<YardElementId, YardMapBox>;
  /** More areas of an element that sits in two places (Rustavi's garage bays); framed the same, without a badge. */
  moreAreas?: Partial<Record<YardElementId, YardMapBox[]>>;
};

/** Plans by yard slug. Yards without one show only the order. */
export const YARD_MAPS: Partial<Record<string, YardMap>> = {
  gori: {
    width: 940,
    height: 1754,
    ground: "M156 0H880V1754H30L15 597H156Z",
    fills: [{ kind: "grass", d: "M880 0H936V1754H880Z" }],
    trees: [],
    solid: [
      // figure 8: outer line open at the bottom (the way in), two islands
      "M452 370A143 143 0 1 1 608 370A143 143 0 0 1 606 611M454 611A143 143 0 0 1 452 370",
      "M458 250a72 72 0 1 0 144 0a72 72 0 1 0 -144 0",
      "M458 490a72 72 0 1 0 144 0a72 72 0 1 0 -144 0",
      // hill: the far right lane, with its stop line across
      "M797 450V891M797 782H880",
      // parallel parking bays
      "M128 834H68V1027H132V1142H218",
      "M138 1286H78V1480H145V1596H226",
      // driving lane and the zigzag lane
      "M291 825V1372Q291 1470 397 1515",
      "M362 834V1437",
      "M567 835V1437H468",
      // dead end: a two-lane box with a dotted divider, open at its top right
      "M751 1207H651V1407H860V1192",
      // garage boxes
      "M368 1645V1750M431 1645V1750M618 1645V1750M681 1645V1750",
      "M376 1700l24 -24M376 1744l48 -48M402 1744l26 -26M626 1700l24 -24M626 1744l48 -48M652 1744l26 -26",
      // cone marks along the zigzag lane
      "M470 925l27 -22M470 1062l27 -22M470 1187l27 -22M470 1306l27 -22",
    ],
    dashed: [
      "M397 1515Q450 1538 510 1538H857",
      "M468 834V1437",
      "M210 821L222 1596",
      // from the start to the first bay
      "M180 728Q120 760 104 806",
    ],
    dotted: ["M129 834V1027", "M139 1286V1480", "M838 1197V1366"],
    arrows: [
      { x: 437, y: 322, angle: -45 },
      { x: 600, y: 308, angle: -135 },
      { x: 470, y: 560, angle: 135 },
      { x: 625, y: 533, angle: 45 },
      { x: 520, y: 1330, angle: -15 },
      { x: 102, y: 812, angle: 190 },
    ],
    start: { x: 250, y: 690, rx: 128, ry: 46 },
    elements: {
      parallel: { x: 52, y: 815, w: 182, h: 795 },
      garage: { x: 352, y: 1632, w: 345, h: 118 },
      zigzag: { x: 456, y: 820, w: 124, h: 630 },
      figure8: { x: 378, y: 98, w: 304, h: 540 },
      // owner: the box at the bottom right is the dead end (2026-12-10), the far right lane the hill (2026-12-19)
      deadend: { x: 640, y: 1182, w: 232, h: 238 },
      hill: { x: 788, y: 440, w: 100, h: 460 },
    },
  },
  kutaisi: {
    width: 1135,
    height: 1754,
    ground: "M0 0H1135V1754H0Z",
    fills: [
      { kind: "building", d: "M37 0H340V59H37Z" },
      { kind: "building", d: "M449 0H693V128H449Z" },
      { kind: "building", d: "M693 0H861V91H693Z" },
      { kind: "grass", d: "M190 200H246V230H219V1271H190Z" },
      { kind: "grass", d: "M0 909H64V1615H0Z" },
      { kind: "grass", d: "M875 193H1128V1251H875Z" },
      { kind: "grass", d: "M396 1440H872V1690L0 1660V1615H139V1525H396Z" },
      { kind: "pavement", d: "M246 200H334V230H246Z" },
      { kind: "pavement", d: "M674 200H861V230H674Z" },
      // football pitch in the middle of the yard, with a hatched apron
      { kind: "hatch", d: "M406 209H586L684 340H337Z" },
      { kind: "plain", d: "M433 340V265H572V340Z" },
      { kind: "pitch", d: "M337 340H684V1070H337Z" },
      // hill: a raised slab
      { kind: "pavement", d: "M342 1360H684V1435H342Z" },
      // garage corner
      { kind: "pavement", d: "M77 1444H310V1519H137V1615H77Z" },
      { kind: "hatch", d: "M77 1513H137V1615H77Z" },
    ],
    trees: [
      ...treeRow("y", 204, 215, 1255, 35, 11),
      ...treeRow("y", 22, 935, 1595, 45, 12),
      { x: 985, y: 1000, r: 55 },
      { x: 940, y: 1230, r: 24 },
      { x: 330, y: 1700, r: 30 },
      { x: 400, y: 1690, r: 26 },
      { x: 720, y: 1520, r: 34 },
      { x: 760, y: 1620, r: 40 },
      { x: 700, y: 1700, r: 30 },
    ],
    solid: [
      // pitch markings
      "M337 340H684V1070H337Z",
      "M337 665H684",
      "M430 340V447H588V340",
      "M487 340V350H532V340",
      "M433 1070V957H594V1070",
      "M492 1070V1053H537V1070",
      "M433 340V265H572V340",
      // parallel parking: two bays on the left
      "M118 300H70V444H116V532",
      "M128 674H75V1262",
      "M134 1262H176",
      // pedestrian crossing
      "M226 684V740M238 684V740M250 684V740M262 684V740M274 684V740M286 684V740M298 684V740M310 684V740M322 684V740",
      // zigzag lane: right line, stop line, cone marks
      "M856 358V978",
      "M791 818H824",
      "M775 385l28 -22M775 503l28 -22M775 604l28 -22M775 706l28 -22",
      // figure 8 on its side, open on the right (the way in), two islands
      "M530.5 1183A104 104 0 1 0 530.5 1299A104 104 0 0 0 717 1271M716 1209A104 104 0 0 0 530.5 1183",
      "M391 1241a53 53 0 1 0 106 0a53 53 0 1 0 -106 0",
      "M564 1241a53 53 0 1 0 106 0a53 53 0 1 0 -106 0",
      // hill slab divider
      "M438 1362V1433",
      // garage box and the bar beside it
      "M77 1513V1615H137V1519",
      "M321 1444V1519",
      // dead end: a two-lane box open on the left
      "M872 1264H1043V1417H872",
    ],
    dashed: [
      "M64 160V1615",
      "M334 209H674",
      "M118 300H180",
      "M116 532H180",
      "M128 674H180",
      "M130 674V1262",
      "M75 1262H134",
      "M271 353V642",
      "M273 877V1048",
      "M773 353V1084",
      "M868 200V1251",
      "M872 1342H1030",
      // from the start towards the first bay
      "M412 160H160",
    ],
    dotted: [
      "M59 107H358",
      "M875 1253H1128",
      "M342 1360H684M342 1435H684",
      "M137 1519H396",
    ],
    arrows: [
      { x: 140, y: 176, angle: 225 },
      { x: 369, y: 237, angle: 45 },
      { x: 244, y: 492, angle: 0 },
      { x: 305, y: 492, angle: 0 },
      { x: 155, y: 610, angle: 180 },
      { x: 244, y: 925, angle: 0 },
      { x: 305, y: 925, angle: 0 },
      { x: 107, y: 1342, angle: 180 },
      { x: 505, y: 1104, angle: -90 },
      { x: 655, y: 1102, angle: -60 },
      { x: 775, y: 1165, angle: 30 },
      { x: 792, y: 1278, angle: -70 },
      { x: 810, y: 1388, angle: 90 },
      { x: 285, y: 1401, angle: 90 },
      { x: 468, y: 1195, angle: 135 },
      { x: 470, y: 1310, angle: 225 },
      { x: 648, y: 1180, angle: -60 },
      { x: 665, y: 1305, angle: 45 },
    ],
    start: { x: 585, y: 163, rx: 60, ry: 22 },
    elements: {
      parallel: { x: 60, y: 290, w: 130, h: 985 },
      zigzag: { x: 762, y: 345, w: 105, h: 485 },
      garage: { x: 66, y: 1500, w: 80, h: 122 },
      hill: { x: 336, y: 1356, w: 356, h: 88 },
      deadend: { x: 865, y: 1256, w: 186, h: 170 },
      figure8: { x: 330, y: 1125, w: 400, h: 222 },
    },
  },
  rustavi: {
    width: 830,
    height: 1754,
    ground: "M0 0H830V1754H0Z",
    fills: [
      { kind: "grass", d: "M61 0H449V62H140Q112 62 112 90V1754H61Z" },
      {
        kind: "grass",
        d: "M198 141H342Q366 150 364 182Q362 212 340 225H262V578L503 604Q526 612 524 640V665Q520 690 500 690L193 679Z",
      },
      { kind: "grass", d: "M778 140H792V406H762V140Z" },
      { kind: "grass", d: "M754 485Q768 465 792 462V872H727Z" },
      { kind: "grass", d: "M727 912H792V1062H727Z" },
      { kind: "grass", d: "M727 1102H792V1497H727Z" },
      {
        kind: "grass",
        d: "M340 1738V1700Q340 1690 352 1690H418V1622H462V1690H590V1622H634V1690H743V1497H792V1738Z",
      },
      { kind: "grass", d: "M171 1738V1708Q171 1696 184 1696H305V1738Z" },
      // stadium block: grass around a pitch with a court and stands
      {
        kind: "grass",
        d: "M187 765L193 1517H625Q642 1517 642 1500V834Q630 790 583 772Z",
      },
      { kind: "building", d: "M262 779H535V936H262Z" },
      { kind: "grass", d: "M289 968H556V1471H289Z" },
      { kind: "pavement", d: "M237 1094H308V1342H237Z" },
      { kind: "pitch", d: "M308 1094H364V1342H308Z" },
      { kind: "court", d: "M364 1094H483V1342H364Z" },
    ],
    trees: [],
    solid: [
      "M112 1740V90Q112 62 140 62H449",
      "M156 203Q160 120 193 112H326",
      "M262 70V112",
      "M198 141H342Q366 150 364 182Q362 212 340 225H262V578L503 604Q526 612 524 640V665Q520 690 500 690L193 679Z",
      // pedestrian crossings
      "M208 690H257M208 700H257M208 710H257M208 720H257M208 730H257M208 740H257M208 750H257",
      "M117 770V818M127 770V818M137 770V818M147 770V818M157 770V818M167 770V818M177 770V818",
      "M278 685V727L490 734",
      // two zigzag lanes, stop lines, cone marks
      "M541 203L527 690",
      "M647 214V647M655 214V647",
      "M584 642L640 650",
      "M698 652L750 657",
      "M590 280l22 -16M590 376l22 -16M590 467l22 -16M590 553l22 -16",
      "M716 280l22 -16M716 376l22 -16M716 467l22 -16M716 553l22 -16",
      // figure 8, open at the top right
      figureEightPath({ x: 426, y: 355 }, { x: 384, y: 480 }, 80, {
        on: "a",
        from: -105,
        to: -38,
      }),
      circlePath({ x: 428, y: 353 }, 41),
      circlePath({ x: 385, y: 479 }, 41),
      // two dead ends side by side at the top (owner 2026-12-10, as in the TikTok video): three walls, and a line over
      // the right half of the mouth (crossed going in); the car turns round inside the right one
      "M548 126V8H645V126M597 126H645",
      "M660 126V8H778V126M719 126H778",
      // stadium edge and pitch markings
      "M187 765L193 1517H625Q642 1517 642 1500V834Q630 790 583 772Z",
      "M289 968H556V1471H289Z",
      "M289 1225H556",
      "M360 968V1048H476V968",
      "M360 1471V1380H476V1471",
      "M237 1094H483V1342H237Z",
      // parallel parking: three bays on the left
      "M139 1160H107M107 1273H137M102 1337H176",
      "M137 1358H102M102 1444H135M100 1513H176",
      "M134 1532H100M100 1624H132M126 1690H171",
      "M150 1337v-14M160 1337v-14M170 1337v-14",
      "M150 1513v-14M160 1513v-14M170 1513v-14",
      "M145 1690v-14M155 1690v-14M165 1690v-14",
      // four garage bays (owner 2026-12-10): two at the bottom open at the top, two on the right open to the left
      "M418 1622V1690H462V1622",
      "M590 1622V1690H634V1622",
      "M726 872H792V912H726",
      "M726 1062H792V1102H726",
      "M727 912V1062M727 1102V1497",
    ],
    dashed: [
      "M155 225V631",
      "M586 208L580 642",
      "M714 214L708 647",
      "M139 1160V1337",
      "M137 1358V1513",
      "M134 1532V1690",
      "M176 1578H588",
      "M681 1107V1460",
    ],
    dotted: [],
    arrows: [
      { x: 602, y: 590, angle: -15 },
      { x: 722, y: 590, angle: -15 },
      { x: 394, y: 305, angle: 225, size: 0.55 },
      { x: 483, y: 334, angle: -30, size: 0.55 },
      { x: 353, y: 431, angle: 45, size: 0.55 },
      { x: 444, y: 460, angle: 150, size: 0.55 },
      { x: 134, y: 893, angle: 180 },
      { x: 134, y: 1016, angle: 180 },
    ],
    elements: {
      garage: { x: 400, y: 1610, w: 240, h: 90 },
      zigzag: { x: 575, y: 200, w: 190, h: 470 },
      deadend: { x: 540, y: 0, w: 246, h: 142 },
      figure8: { x: 296, y: 262, w: 220, h: 310 },
      hill: { x: 188, y: 52, w: 150, h: 70 },
      parallel: { x: 96, y: 1150, w: 90, h: 550 },
    },
    moreAreas: { garage: [{ x: 714, y: 860, w: 90, h: 254 }] },
  },
  batumi: {
    width: 1060,
    height: 1754,
    ground: "M0 0H1060V1754H0Z",
    fills: [
      {
        kind: "water",
        d: "M0 0H10Q40 120 115 240Q60 330 130 380Q70 440 115 520Q90 620 130 745Q80 830 125 940Q85 1080 140 1260Q120 1450 150 1580Q95 1660 105 1754H0Z",
      },
      {
        kind: "grass",
        d: "M155 262V235Q155 209 185 209H905Q973 209 975 275L1050 1612L449 1618V1561H935L928 290Q928 262 900 262Z",
      },
      {
        kind: "grass",
        d: "M176 1631H449V1700Q430 1735 400 1740L270 1722Q200 1705 176 1660Z",
      },
      { kind: "building", d: "M176 299H396V508H176Z" },
      { kind: "building", d: "M160 1492H422V1631H160Z" },
      {
        kind: "grass",
        d: "M422 321H829V535H690V362H631V529H556V369H428V524H422Z",
      },
      { kind: "grass", d: "M342 736H410V1262H342Z" },
      { kind: "grass", d: "M519 768H578V1147H797V1283H519Z" },
      // hill: a raised slab
      { kind: "pavement", d: "M850 791H925V1150H850Z" },
    ],
    trees: [
      ...treeRow("y", 376, 759, 1243, 35, 13),
      ...treeRow("y", 551, 787, 1262, 35, 13),
      ...[1157, 1192, 1228, 1262].flatMap((y) =>
        treeRow("x", y, 606, 724, 59, 13),
      ),
      { x: 460, y: 342, r: 22 },
      { x: 594, y: 364, r: 22 },
      { x: 738, y: 380, r: 22 },
      { x: 594, y: 470, r: 22 },
      { x: 770, y: 470, r: 22 },
      { x: 807, y: 519, r: 18 },
    ],
    solid: [
      "M142 1508V287H954",
      // bays off the top courtyard
      "M428 524V369H551V521M492 521H551",
      "M631 529V362H690V529",
      "M639 529V438H684V529",
      "M840 535V332H920V535",
      // figure 8, open at the top
      figureEightPath({ x: 697, y: 827 }, { x: 697, y: 1028 }, 111, {
        on: "a",
        from: -126,
        to: -58,
      }),
      circlePath({ x: 697, y: 827 }, 57),
      circlePath({ x: 697, y: 1025 }, 57),
      // zigzag lane on the left: stop line and cone marks
      "M203 733H267",
      "M203 733L198 1235",
      "M248 950l20 -16M248 1057l20 -16M248 1169l20 -16",
      "M519 572V615",
      "M797 1182H917",
      "M467 1401V1460",
      // parallel parking: an L-shaped box, lane on top, bay below the dashed line
      "M543 1430V1401H786V1460H695V1508H540V1480",
    ],
    dashed: ["M267 733V1240", "M543 1463H684", "M840 535H920"],
    dotted: [
      "M176 1503V524H417V321H829V535",
      "M930 300V1519H428",
      "M342 736H410V1262H342Z",
      "M519 768H578V1147H797V1283H519Z",
      "M850 791V1150M925 791V1150",
    ],
    arrows: [
      { x: 626, y: 789, angle: 225, size: 0.6 },
      { x: 761, y: 781, angle: -45, size: 0.6 },
      { x: 631, y: 979, angle: 45, size: 0.6 },
      { x: 768, y: 979, angle: 135, size: 0.6 },
      { x: 246, y: 797, angle: 160 },
    ],
    start: { x: 348, y: 1409, rx: 62, ry: 24 },
    elements: {
      // checked in the moedanze.ge simulator (2026-12-16): parking = the L box at the bottom, garage = the narrow bay
      // in the top garden, dead end = the U box left of it (parking was top right and the dead end at the bottom)
      parallel: { x: 532, y: 1391, w: 262, h: 125 },
      hill: { x: 842, y: 783, w: 92, h: 375 },
      garage: { x: 625, y: 355, w: 73, h: 182 },
      figure8: { x: 578, y: 708, w: 238, h: 440 },
      deadend: { x: 418, y: 359, w: 143, h: 170 },
      zigzag: { x: 190, y: 725, w: 88, h: 525 },
    },
  },
  telavi: {
    width: 1060,
    height: 1754,
    ground: "M0 0H1060V1754H0Z",
    fills: [
      { kind: "grass", d: "M0 0H1060V125L0 112Z" },
      { kind: "grass", d: "M975 134H1048L850 1754H775Z" },
      // hill: a ramp along the left edge
      { kind: "pavement", d: "M61 626H137V1101H61Z" },
      { kind: "pitch", d: "M24 1451L804 1478V1545L24 1520Z" },
      { kind: "building", d: "M5 1526L815 1549L804 1690L5 1727Z" },
    ],
    trees: [],
    solid: [
      "M0 112L1048 126",
      // parallel parking bay, top left
      "M61 321V248H171V187H353V248",
      "M178 230l22 -18M345 230l18 -16",
      // dead end: a wide box with a stop line
      "M471 345V182L658 192L652 353H567",
      "M478 210l22 -16M478 270l22 -16M640 230l22 -16M640 280l22 -16",
      // garage box, top right
      "M856 360L863 257H928L916 369",
      "M870 290l18 -14M870 330l18 -14M905 280l14 -12M905 330l14 -12",
      "M642 444L752 455",
      // zigzag lane on the right: stop line and cone marks
      "M704 556L642 1123",
      "M879 583L818 1139",
      "M736 1130L818 1142",
      "M790 658l24 -16M782 786l24 -16M775 909l24 -16M765 1016l24 -16",
      // figure 8, open at the top
      figureEightPath({ x: 495, y: 746 }, { x: 464, y: 979 }, 131, {
        on: "a",
        from: -117,
        to: -49,
      }),
      circlePath({ x: 495, y: 746 }, 67),
      circlePath({ x: 465, y: 979 }, 67),
      "M267 641V810H338V645",
      // hill lines
      "M61 626V1101",
      "M137 626V765M137 877V1101",
      "M70 765H134",
      "M367 1273V1422",
      "M5 1526L815 1549L804 1690L5 1727Z",
    ],
    dashed: ["M171 248H348", "M797 569L738 1130"],
    dotted: ["M30 1438V128H968L888 861L846 1220", "M267 641H338"],
    arrows: [
      { x: 428, y: 676, angle: 225, size: 0.6 },
      { x: 578, y: 700, angle: -30, size: 0.6 },
      { x: 401, y: 904, angle: 60, size: 0.6 },
      { x: 556, y: 930, angle: 135, size: 0.6 },
      { x: 772, y: 1067, angle: -10 },
    ],
    start: { x: 305, y: 1267, rx: 62, ry: 26 },
    elements: {
      zigzag: { x: 630, y: 545, w: 260, h: 610 },
      garage: { x: 846, y: 247, w: 92, h: 132 },
      figure8: { x: 352, y: 612, w: 290, h: 512 },
      deadend: { x: 461, y: 172, w: 210, h: 196 },
      parallel: { x: 50, y: 177, w: 315, h: 150 },
      hill: { x: 50, y: 616, w: 100, h: 495 },
    },
  },
  zugdidi: {
    width: 880,
    height: 1754,
    ground: "M0 0H880V1754H0Z",
    fills: [
      {
        kind: "grass",
        d: "M21 120Q21 50 90 48H187L176 861L118 1645H70Q21 1640 21 1600Z",
      },
      {
        kind: "grass",
        d: "M626 73Q682 82 680 120L572 790Q570 815 600 825L760 880L590 877L519 834Z",
      },
      {
        kind: "grass",
        d: "M592 877H840Q870 900 860 940L730 1720Q720 1750 690 1752H600L604 1524L690 1535L792 971L583 877Z",
      },
      { kind: "building", d: "M640 1104L752 1130L684 1524L567 1506Z" },
      // hill: a raised slab
      { kind: "pavement", d: "M310 1144H398L383 1519H294Z" },
      { kind: "hatch", d: "M396 786L481 797L471 847L396 829Z" },
    ],
    trees: [],
    solid: [
      // figure 8, open at the bottom
      figureEightPath({ x: 470, y: 190 }, { x: 430, y: 380 }, 117, {
        on: "b",
        from: 68,
        to: 135,
      }),
      circlePath({ x: 468, y: 190 }, 59),
      circlePath({ x: 429, y: 380 }, 60),
      // parallel parking bay
      "M278 581L230 574L205 729L251 736",
      "M251 736L237 829L294 834",
      // garage: a channel down to a hatched box
      "M342 590L305 824M350 590L313 824",
      "M353 590L433 607L401 786L481 797L471 847L396 829",
      // dead end: a turned box with a stop line
      "M497 896L631 930L588 1101L455 1059L466 1010",
      "M520 1075l18 -14M560 1090l18 -14M600 960l18 -14",
      // zigzag lane: stop line and cone marks
      "M155 1053V1508",
      "M187 1040L246 1046",
      "M308 1064L273 1519",
      "M234 1150l22 -16M226 1240l22 -16M218 1332l22 -16M210 1438l22 -16",
      "M312 1409H385",
    ],
    dashed: ["M278 581L253 736", "M248 1061L209 1508"],
    dotted: [
      "M198 48L610 73L497 824L583 861L792 971L690 1535L604 1524L572 1727L118 1645L176 861Z",
      "M310 1144L294 1519M398 1144L383 1519",
    ],
    arrows: [
      { x: 385, y: 219, angle: -30, size: 0.6 },
      { x: 524, y: 251, angle: 225, size: 0.6 },
      { x: 353, y: 412, angle: 150, size: 0.6 },
      { x: 487, y: 438, angle: 45, size: 0.6 },
      { x: 219, y: 1096, angle: 160 },
    ],
    start: { x: 366, y: 928, rx: 88, ry: 25 },
    elements: {
      garage: { x: 300, y: 610, w: 188, h: 245 },
      figure8: { x: 303, y: 63, w: 294, h: 432 },
      parallel: { x: 196, y: 566, w: 92, h: 178 },
      deadend: { x: 446, y: 888, w: 194, h: 222 },
      zigzag: { x: 145, y: 1032, w: 138, h: 490 },
      hill: { x: 286, y: 1134, w: 120, h: 395 },
    },
  },
  poti: {
    top: 190,
    width: 1240,
    height: 1320,
    ground: "M0 190H1240V1510H0Z",
    fills: [
      {
        kind: "grass",
        d: "M0 481Q60 340 150 321L1005 217Q1160 260 1182 401L1240 750V1323L0 1481Z",
      },
      { kind: "plain", d: "M0 490L1067 344L1214 1221L107 1371Z" },
      // hill: a raised slab along the top
      { kind: "pavement", d: "M316 481L818 412L832 497L332 561Z" },
    ],
    trees: [],
    solid: [
      "M0 481Q60 340 150 321L1005 217Q1160 260 1182 401L1240 750",
      "M0 1481L1240 1323",
      // dead end: a box on the top left
      "M230 495L30 517L56 711L251 687M237 583L230 495",
      "M60 540l20 16M110 520l20 16M90 690l20 16M220 690l20 16",
      // garage box below it
      "M187 815L70 829L80 904L198 888",
      "M100 830l18 14M150 825l18 14",
      "M674 433L684 503",
      // parallel parking on the right
      "M936 604L968 861",
      "M976 595L1006 731L1102 702L1134 861",
      "M1070 925L1134 921L1130 877",
      "M989 962L1070 954",
      // figure 8 on its side, open on the left
      figureEightPath({ x: 570, y: 915 }, { x: 815, y: 895 }, 150, {
        on: "a",
        from: 139,
        to: -147,
      }),
      circlePath({ x: 572, y: 920 }, 75),
      circlePath({ x: 815, y: 896 }, 75),
      "M369 1099L979 1030",
      // zigzag lane along the bottom: stop line and cone marks
      "M390 1296L995 1228",
      "M383 1198L388 1296",
      "M513 1192l20 16M631 1176l20 16M754 1163l20 16M888 1150l20 16",
    ],
    dashed: ["M385 1198L989 1134", "M1043 749L1059 856"],
    dotted: [
      "M0 490L1067 344L1214 1221L107 1371",
      "M316 481L818 412M332 561L832 497",
      "M1000 928H1043",
    ],
    arrows: [
      { x: 503, y: 823, angle: 225, size: 0.6 },
      { x: 749, y: 791, angle: 45, size: 0.6 },
      { x: 524, y: 1011, angle: 110, size: 0.6 },
      { x: 761, y: 984, angle: -60, size: 0.6 },
      { x: 449, y: 1217, angle: 70 },
    ],
    start: { x: 1102, y: 1121, rx: 58, ry: 20 },
    elements: {
      parallel: { x: 925, y: 590, w: 215, h: 345 },
      hill: { x: 306, y: 402, w: 536, h: 168 },
      deadend: { x: 22, y: 485, w: 236, h: 236 },
      garage: { x: 56, y: 805, w: 152, h: 110 },
      figure8: { x: 412, y: 735, w: 570, h: 335 },
      zigzag: { x: 375, y: 1125, w: 630, h: 180 },
    },
  },
  ozurgeti: {
    top: 100,
    width: 1040,
    height: 1500,
    ground: "M0 100H1040V1600H0Z",
    fills: [
      {
        kind: "grass",
        d: "M970 6Q1024 8 1027 40V1754H990V1187H964V1072H970Z",
      },
      // hill: a raised slab along the top
      { kind: "pavement", d: "M301 258L703 207L717 278L316 327Z" },
      { kind: "building", d: "M842 1256L936 1239L959 1348L855 1379Z" },
    ],
    trees: [],
    solid: [
      "M589 218L595 281",
      // zigzag lane on the left: stop line and cone marks
      "M94 522L138 1072",
      "M270 505L312 1061",
      "M94 517L178 511",
      "M190 615l-18 14M196 724l-18 14M202 840l-18 14M211 964l-18 14",
      // figure 8, open at the bottom
      figureEightPath({ x: 521, y: 633 }, { x: 565, y: 850 }, 135, {
        on: "b",
        from: 45,
        to: 112,
      }),
      circlePath({ x: 520, y: 637 }, 69),
      circlePath({ x: 565, y: 857 }, 69),
      // parallel parking: a lane with a pocket on the right
      "M813 576V867",
      "M886 576V683H944V861H886",
      "M905 840l18 -14M925 845l14 -12",
      // dead end: a wide box with a stop line
      "M195 1336L224 1506L404 1465L377 1302",
      "M195 1336L276 1319",
      "M205 1360l18 -14M215 1480l18 -14M370 1350l18 -14M380 1440l18 -14",
      // two garage boxes
      "M459 1334L480 1462L540 1451L511 1319",
      "M588 1299L620 1426L680 1411L643 1279",
      "M830 1150L847 1204",
    ],
    dashed: [
      "M180 513L220 1066",
      "M813 576H886",
      "M886 690V861",
      "M813 867H886",
    ],
    dotted: [
      "M9 270L970 132V1072L1031 1084V1181L964 1187L976 1353L189 1572L92 1055L57 1003L55 877Z",
      "M301 258L703 207M316 327L717 278",
    ],
    arrows: [
      { x: 442, y: 706, angle: -45, size: 0.6 },
      { x: 608, y: 672, angle: 210, size: 0.6 },
      { x: 505, y: 934, angle: 120, size: 0.6 },
      { x: 654, y: 888, angle: 30, size: 0.6 },
      { x: 161, y: 586, angle: 160 },
    ],
    start: { x: 832, y: 1089, rx: 95, ry: 25 },
    elements: {
      parallel: { x: 803, y: 566, w: 150, h: 305 },
      hill: { x: 292, y: 195, w: 435, h: 142 },
      zigzag: { x: 84, y: 495, w: 130, h: 585 },
      deadend: { x: 185, y: 1295, w: 230, h: 220 },
      garage: { x: 449, y: 1270, w: 241, h: 200 },
      figure8: { x: 375, y: 487, w: 335, h: 500 },
    },
  },
  akhaltsikhe: {
    top: 280,
    width: 1240,
    height: 1474,
    ground: "M0 280H1240V1754H0Z",
    fills: [
      { kind: "pavement", d: "M0 296H1240V1754H0Z" },
      { kind: "grass", d: "M0 235H1240V296H0Z" },
      {
        kind: "grass",
        d: "M0 408L430 413L69 878L40 934L103 1239L959 1457L1137 877L1240 900V1754H0Z",
      },
      {
        kind: "plain",
        d: "M482 324H654L597 436L815 735L1165 821L1137 877L959 1457L103 1239L40 934L69 878L430 413Z",
      },
      {
        kind: "grass",
        d: "M494 491L599 436L721 603L815 549L855 563L817 677L775 664L721 827L689 827Z",
      },
      {
        kind: "grass",
        d: "M379 971L526 1003L491 1153L790 1233L778 1281L331 1166Z",
      },
      { kind: "court", d: "M121 660L230 563L264 597L172 706Z" },
      // hill: a raised slab on the right
      { kind: "pavement", d: "M1047 975L1104 990L1016 1273L955 1258Z" },
    ],
    trees: [
      { x: 588, y: 467, r: 11 },
      { x: 526, y: 502, r: 11 },
      { x: 606, y: 499, r: 11 },
      { x: 546, y: 532, r: 11 },
      { x: 626, y: 532, r: 11 },
      { x: 566, y: 564, r: 11 },
      { x: 645, y: 564, r: 11 },
      { x: 586, y: 596, r: 11 },
      { x: 666, y: 596, r: 11 },
      { x: 604, y: 628, r: 11 },
      { x: 685, y: 627, r: 11 },
      { x: 623, y: 659, r: 11 },
      { x: 703, y: 658, r: 11 },
      { x: 643, y: 690, r: 11 },
      { x: 722, y: 690, r: 11 },
      { x: 662, y: 722, r: 11 },
      { x: 742, y: 721, r: 11 },
      { x: 682, y: 754, r: 11 },
      { x: 700, y: 786, r: 11 },
      { x: 396, y: 1017, r: 11 },
      { x: 431, y: 1024, r: 11 },
      { x: 466, y: 1034, r: 11 },
      { x: 502, y: 1045, r: 11 },
      { x: 379, y: 1079, r: 11 },
      { x: 414, y: 1087, r: 11 },
      { x: 450, y: 1096, r: 11 },
      { x: 486, y: 1105, r: 11 },
      { x: 363, y: 1148, r: 11 },
      { x: 398, y: 1157, r: 11 },
      { x: 435, y: 1166, r: 11 },
      { x: 471, y: 1177, r: 11 },
      { x: 506, y: 1186, r: 11 },
      { x: 543, y: 1195, r: 11 },
      { x: 579, y: 1205, r: 11 },
      { x: 614, y: 1215, r: 11 },
      { x: 650, y: 1224, r: 11 },
      { x: 687, y: 1233, r: 11 },
      { x: 722, y: 1242, r: 11 },
      { x: 758, y: 1251, r: 11 },
      { x: 689, y: 1520, r: 45 },
      { x: 804, y: 1497, r: 30 },
      { x: 436, y: 1485, r: 20 },
      { x: 1137, y: 1348, r: 40 },
    ],
    solid: [
      // zigzag lane: stop line and cone marks
      "M293 574L172 878L147 934",
      "M434 643L319 878L253 1003",
      "M326 566L384 584",
      "M356 614l-20 6M316 746l-20 6M287 817l-20 6",
      "M532 712L577 685",
      // dead end: a channel and a box with a stop line
      "M717 859L769 664L815 677L790 855",
      "M809 749L939 775L918 878",
      "M820 800l18 -10M830 840l18 -10",
      "M471 877L476 944H482",
      // figure 8 on its side, open on the right
      figureEightPath({ x: 634, y: 1078 }, { x: 789, y: 1038 }, 100, {
        on: "b",
        from: -49,
        to: 20,
      }),
      circlePath({ x: 634, y: 1078 }, 49),
      circlePath({ x: 789, y: 1038 }, 49),
      // garage box on the left
      "M94 1063L175 1074",
      "M94 1061L92 1104L172 1116",
      "M110 1100l14 -10M130 1102l14 -10",
      // parallel parking bay at the bottom
      "M416 1262L404 1299L534 1328L540 1290L620 1308L626 1265",
      "M993 1181L1042 1193",
    ],
    dashed: ["M379 591L247 878L195 969", "M416 1262L530 1288"],
    dotted: ["M1047 975L955 1258M1104 990L1016 1273"],
    arrows: [
      { x: 664, y: 1012, angle: 100, size: 0.55 },
      { x: 689, y: 1118, angle: 220, size: 0.55 },
      { x: 817, y: 972, angle: -100, size: 0.55 },
      { x: 844, y: 1084, angle: 40, size: 0.55 },
      { x: 344, y: 643, angle: 190 },
    ],
    elements: {
      zigzag: { x: 140, y: 560, w: 300, h: 450 },
      garage: { x: 84, y: 1052, w: 100, h: 75 },
      parallel: { x: 396, y: 1252, w: 238, h: 86 },
      hill: { x: 945, y: 965, w: 170, h: 318 },
      figure8: { x: 524, y: 928, w: 366, h: 258 },
      deadend: { x: 708, y: 652, w: 240, h: 236 },
    },
  },
  sachkhere: {
    width: 1240,
    height: 1754,
    ground: "M0 0H1240V1754H0Z",
    fills: [
      { kind: "grass", d: "M9 6H936Q960 10 959 52L896 287L9 247Z" },
      { kind: "grass", d: "M1154 0Q1210 10 1205 52L763 1754H700Z" },
      { kind: "pavement", d: "M0 1598L700 1681L690 1754H0Z" },
      // hill: a ramp along the right
      { kind: "pavement", d: "M869 635L936 643L786 1279L703 1256Z" },
    ],
    trees: [],
    solid: [
      "M9 6H936Q960 10 959 52L896 287L9 247Z",
      "M0 270L901 308",
      // parallel parking: an L-shaped bay with a stop line
      "M344 304L741 333",
      "M344 316L336 408L494 419",
      "M482 419V491L733 505V436",
      "M755 344L752 431",
      // zigzag lane: stop line and cone marks
      "M34 499L60 1262",
      "M37 496H149",
      "M137 522l-22 16M137 660l-22 16M137 798l-22 16M143 957l-22 16M149 1135l-22 16",
      "M273 494L298 1267",
      // figure 8, open at the bottom
      figureEightPath({ x: 484, y: 693 }, { x: 483, y: 998 }, 178, {
        on: "b",
        from: 55,
        to: 125,
      }),
      circlePath({ x: 482, y: 697 }, 92),
      circlePath({ x: 483, y: 998 }, 91),
      // hill: ramp edges and cross lines
      "M844 631L781 878L689 1244",
      "M869 635L809 878L703 1256",
      "M936 643L884 878L786 1279",
      "M815 821L878 838",
      "M755 1072L827 1089",
      // garage box
      "M235 1460L220 1603L144 1598L158 1449",
      "M160 1480l18 -12M155 1530l18 -12M150 1580l18 -12M220 1490l14 -10M215 1550l14 -10",
      // dead end: a box with a stop line
      "M608 1414L499 1396L450 1612L698 1669L741 1445",
      "M482 1353L471 1434",
      "M465 1580l18 -12M480 1520l18 -12M700 1640l18 -12M720 1500l18 -12",
    ],
    dashed: [
      "M9 270V1371",
      "M494 419L733 436",
      "M149 496L161 878L175 1267",
      "M129 1379L281 1391",
    ],
    dotted: [],
    arrows: [
      { x: 373, y: 763, angle: -45, size: 0.7 },
      { x: 585, y: 763, angle: 225, size: 0.7 },
      { x: 373, y: 1061, angle: 135, size: 0.7 },
      { x: 591, y: 1061, angle: 30, size: 0.7 },
      { x: 121, y: 597, angle: 160 },
    ],
    start: { x: 930, y: 460, rx: 60, ry: 30 },
    elements: {
      parallel: { x: 326, y: 296, w: 440, h: 218 },
      zigzag: { x: 26, y: 486, w: 160, h: 790 },
      garage: { x: 136, y: 1440, w: 110, h: 172 },
      figure8: { x: 296, y: 505, w: 380, h: 650 },
      deadend: { x: 440, y: 1343, w: 310, h: 335 },
      hill: { x: 690, y: 620, w: 256, h: 668 },
    },
  },
  akhalkalaki: {
    width: 1000,
    height: 1754,
    ground: "M0 0H1000V1754H0Z",
    fills: [
      {
        kind: "grass",
        d: "M40 100Q40 29 110 29H745Q800 29 805 90L850 1754H390L396 1080Q396 1062 375 1060L75 1030Q40 1020 40 980ZM138 86L687 98L729 878L781 1754H603L580 1606L505 1612L448 1296L471 1061L436 1024L103 992L98 877Z",
      },
      { kind: "grass", d: "M783 11H844L913 1754H861Z" },
      // hill: a raised slab on the left
      { kind: "pavement", d: "M126 431L201 422L172 792L115 792Z" },
      { kind: "court", d: "M698 1485L752 1480L767 1635L712 1640Z" },
      { kind: "building", d: "M626 1612L855 1658L861 1754H637Z" },
    ],
    trees: [],
    solid: [
      // dead end: a wide box with a stop line
      "M220 258L224 106H388L381 258",
      "M308 262H381",
      "M375 293V344",
      "M230 140l18 -14M230 230l18 -14M375 150l14 -12M375 230l14 -12",
      // garage: a narrow box and a channel beside it
      "M557 266L555 170L606 166V262",
      "M626 262L620 106H683L689 262",
      "M565 200l16 -12M565 240l16 -12M595 200l10 -8",
      "M126 534L184 540",
      // figure 8, open at the top
      figureEightPath({ x: 408, y: 560 }, { x: 408, y: 752 }, 123, {
        on: "a",
        from: -125,
        to: -47,
      }),
      circlePath({ x: 409, y: 560 }, 62),
      circlePath({ x: 408, y: 752 }, 63),
      // zigzag lane: stop line and cone marks
      "M530 451L557 969",
      "M687 453L718 969",
      "M637 969H718",
      "M618 540l18 -14M630 660l18 -14M633 758l18 -14M637 855l18 -14",
      "M393 923V986",
      // parallel parking: an L-shaped bay with a stop line
      "M608 1120L668 1118L672 1216H718L729 1379H683",
    ],
    dashed: ["M608 448L637 969", "M677 1221L683 1379"],
    dotted: [
      "M98 877L138 86L687 98L729 878L781 1754M603 1754L580 1606L505 1612L448 1296L471 1061L436 1024L103 992L98 877",
      "M126 431L115 792M201 422L172 792",
    ],
    arrows: [
      { x: 339, y: 505, angle: 225, size: 0.6 },
      { x: 482, y: 511, angle: -45, size: 0.6 },
      { x: 344, y: 700, angle: 45, size: 0.6 },
      { x: 485, y: 700, angle: 135, size: 0.6 },
      { x: 660, y: 900, angle: -20 },
    ],
    start: { x: 595, y: 1511, rx: 80, ry: 22 },
    elements: {
      parallel: { x: 598, y: 1108, w: 140, h: 285 },
      zigzag: { x: 596, y: 440, w: 132, h: 540 },
      garage: { x: 546, y: 96, w: 152, h: 178 },
      figure8: { x: 278, y: 430, w: 262, h: 452 },
      deadend: { x: 212, y: 96, w: 182, h: 255 },
      hill: { x: 106, y: 414, w: 106, h: 388 },
    },
  },
};
