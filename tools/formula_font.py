#!/usr/bin/env python3
"""The font of the formulas (STIX Two Math), cut to the signs formulas use: a third of its weight, so that on a phone the
formulas of a topic stand there at once. The signs that stay look exactly as in the whole font (all 517 formulas of the two courses
were compared dot by dot on 24.12.2026).

To make it again, for example with one more range in SIGNS:
    python3 -m venv /tmp/v && /tmp/v/bin/pip install fonttools brotli
    /tmp/v/bin/python tools/formula_font.py <STIXTwoMath-Regular.ttf, from github.com/stipub/stixfonts>
Browsers keep a font for a week, so a font that changed gets a new name here and in campus/assets/fonts/fonts.css.

tools/validate_chapter.py reads SIGNS: a formula with a sign that is not here would be drawn in some other font."""
import sys
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "campus" / "assets" / "fonts" / "STIXTwoMath-formulas-normal-400.woff2"
RANGES = [
    (0x20, 0x7E), (0xA0, 0xFF), (0x131, 0x131), (0x237, 0x237),                  # Latin
    (0x2C6, 0x2DD), (0x300, 0x33F), (0x1E40, 0x1E41), (0x20D0, 0x20F0),          # what stands over a letter: a dot, a bar, an arrow
    (0x370, 0x3FF),                                                              # Greek
    (0x2000, 0x2044), (0x2050, 0x2064), (0x2070, 0x209C), (0x2100, 0x214F),      # spaces, small numbers, letters that are symbols
    (0x2190, 0x21FF), (0x2200, 0x22FF), (0x2A00, 0x2A0F), (0x2A7D, 0x2A7E),      # arrows and operators
    (0x2300, 0x230F), (0x2320, 0x2321), (0x239B, 0x23B7), (0x23DC, 0x23E1), (0x27C0, 0x27FF),      # brackets, and what tall ones are made of
    (0x25A0, 0x25FF), (0x2605, 0x2605), (0x2609, 0x260A), (0x2648, 0x2648), (0x2713, 0x2713),      # shapes, the Sun, a node, Aries
    (0x1D400, 0x1D49B), (0x1D6A4, 0x1D755), (0x1D7CE, 0x1D7D7),                  # the slanted and the bold letters a browser takes for a variable
]
SIGNS = {n for a, z in RANGES for n in range(a, z + 1)}


def main(src: str):
    from fontTools import subset
    o = subset.Options()
    o.flavor, o.layout_features, o.name_IDs, o.notdef_outline, o.hinting, o.glyph_names = "woff2", ["*"], ["*"], True, True, False
    font = subset.load_font(src, o)
    s = subset.Subsetter(o)
    s.populate(unicodes=sorted(SIGNS))
    s.subset(font)
    subset.save_font(font, str(OUT), o)
    print(f"{OUT.name}: {OUT.stat().st_size // 1024} KB")


if __name__ == "__main__":
    if len(sys.argv) != 2:
        raise SystemExit(__doc__)
    main(sys.argv[1])
