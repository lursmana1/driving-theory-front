"""Rebuild src/fonts: python scripts/fonts/subset.py <dir with google/fonts TTFs> src/fonts

Subset the OFL variable fonts from google/fonts to what prava.ge uses and write woff2 into src/fonts/.

Ranges = Google Fonts' own "latin" + "georgian" subsets (what next/font/google served), plus № and arrows.
"""
import sys

sys.stdout.reconfigure(encoding="utf-8")
from pathlib import Path

from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
from fontTools import subset

SRC = Path(sys.argv[1])
OUT = Path(sys.argv[2])
OUT.mkdir(parents=True, exist_ok=True)

LATIN = (
    "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,"
    "U+2000-206F,U+20AC,U+2122,U+2190-2193,U+2212,U+2215,U+2116,U+FEFF,U+FFFD"
)
GEORGIAN = "U+0589,U+10A0-10FF,U+1C90-1CBA,U+1CBD-1CBF,U+205A,U+2D00-2D2F,U+2E31"


def unicodes(spec):
    out = []
    for part in spec.split(","):
        part = part.strip().replace("U+", "")
        if "-" in part:
            a, b = part.split("-")
            out.extend(range(int(a, 16), int(b, 16) + 1))
        else:
            out.append(int(part, 16))
    return out


def build(src_name, out_name, ranges, limits):
    font = TTFont(SRC / src_name)
    if limits:
        # Save + reload the instance first: subsetting a freshly instanced font in memory breaks on save.
        tmp = OUT.parent / f".tmp-{out_name}.ttf"
        instancer.instantiateVariableFont(font, limits).save(tmp)
        font = TTFont(tmp)
    opts = subset.Options()
    opts.flavor = "woff2"
    opts.layout_features = ["*"]
    opts.name_IDs = ["*"]
    opts.notdef_outline = True
    sub = subset.Subsetter(options=opts)
    sub.populate(unicodes=unicodes(ranges))
    sub.subset(font)
    path = OUT / out_name
    font.flavor = "woff2"
    font.save(path)
    if limits:
        tmp.unlink()
    cmap = font.getBestCmap()
    print(f"{out_name}: {path.stat().st_size // 1024} KB, {len(cmap)} chars, has №: {0x2116 in cmap}, has ა: {0x10D0 in cmap}")


build("notosansgeorgian__NotoSansGeorgian[wdth,wght].ttf", "NotoSansGeorgian-400-700.woff2", LATIN + "," + GEORGIAN, {"wdth": 100, "wght": (400, 700)})
build("geist__Geist[wght].ttf", "Geist-var.woff2", LATIN, None)
build("geistmono__GeistMono[wght].ttf", "GeistMono-var.woff2", LATIN, None)
