#!/usr/bin/env python3
"""One-time helper: vendor the campus fonts (all OFL) from Google Fonts into campus/assets/fonts.
The site itself never touches the network; this script is only run by a developer when fonts change.
Usage: python3 tools/fetch_fonts.py <google-fonts-css-file>           writes fonts.css anew
       python3 tools/fetch_fonts.py <google-fonts-css-file> --add     adds the faces that fonts.css does not have yet"""
import re, sys, subprocess
from pathlib import Path
OUT = Path(__file__).resolve().parent.parent / "campus" / "assets" / "fonts"
KEEP = {"Karantina": {"hebrew", "latin"}, "Noto Sans Hebrew": {"hebrew", "latin"}, "Handjet": {"hebrew", "latin"},
        "Rubik": {"hebrew", "latin"},   # the new design language ("המסלול")
        "Google Sans": {"hebrew", "latin"}, "Heebo": {"hebrew", "latin"}, "Fredoka": {"hebrew", "latin"},   # fonts a learner can pick in the settings
        "STIX Two Text": {"latin", "greek"}, "STIX Two Math": {None, "latin", "math"}}
css = Path(sys.argv[1]).read_text()
blocks = re.findall(r"(?:/\*\s*([\w-]+)\s*\*/\s*)?@font-face\s*\{(.*?)\}", css, re.S)
ADD = "--add" in sys.argv[2:]
have = (OUT / "fonts.css").read_text() if ADD else ""
out = have.rstrip("\n").split("\n") if ADD else ["/* Campus fonts — vendored locally (SIL Open Font License). No network at runtime. */"]
for subset, body in blocks:
    fam = re.search(r"font-family:\s*'([^']+)'", body).group(1)
    if fam not in KEEP or (subset or None) not in KEEP[fam]:
        continue
    style = re.search(r"font-style:\s*(\w+)", body).group(1)
    weight = re.search(r"font-weight:\s*([\d ]+)", body).group(1).strip()
    url = re.search(r"url\((https://[^)]+)\)", body).group(1)
    rng = re.search(r"unicode-range:\s*([^;]+);", body)
    name = f"{fam.replace(' ', '')}-{subset or 'all'}-{style}-{weight.replace(' ', '_')}.woff2"
    if name in have:
        continue
    subprocess.run(["curl", "-sS", "-o", str(OUT / name), url], check=True)
    out.append("@font-face{font-family:'%s';font-style:%s;font-weight:%s;font-display:swap;src:url(%s) format('woff2');%s}" % (
        fam, style, weight, name, ("unicode-range:" + rng.group(1) + ";") if rng else ""))
(OUT / "fonts.css").write_text("\n".join(out) + "\n")
print(len(out) - 1, "faces")
