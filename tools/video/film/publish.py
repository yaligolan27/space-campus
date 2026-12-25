#!/usr/bin/env python3
"""Puts a finished film in its place on the site: publish.py <film> <work folder>

Takes <out>-en.mp4 and <out>-en-poster.jpg from the work folder (add_sound.sh writes them there), copies them into the chapter's videos/,
writes the words of the film beside them (<out>-en.vtt for a phone, <out>.script.md to read) and registers the film in the chapter's data/00-meta.json.
The title and the outline come from the film: name: 'the riddle in one line', about: 'what it goes through'. Then: assemble, build, build_web.
"""
import json, shutil, subprocess, sys
from pathlib import Path

HERE = Path(__file__).resolve().parent; ROOT = HERE.parents[2]; name, work = sys.argv[1], Path(sys.argv[2])
sys.path.insert(0, str(ROOT / "tools"))
import film_words  # noqa: E402
js = "const o={};global.window={};global.FILM=(d)=>{process.stdout.write(JSON.stringify({rows:d.rows,clips:d.clips,name:d.name,about:d.about,sources:d.sources}))};require(process.argv[1])"
film = json.loads(subprocess.run(["node", "-e", js, str(HERE / "films" / f"{name}.js")], capture_output=True, text=True, check=True).stdout)
reg = json.loads((ROOT / "tools/video/videos.json").read_text(encoding="utf8"))[name]; place = ROOT / reg["timeline"]; videos = place.parent; chapter = videos.parent; out = reg["out"]
tl = json.loads((place / "timeline.en.json").read_text(encoding="utf8")); mp4, jpg = work / f"{out}-en.mp4", work / f"{out}-en-poster.jpg"
length = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(mp4)], capture_output=True, text=True, check=True).stdout)
if abs(length - tl["duration"]) > 0.5: sys.exit(f"{mp4} is {length:.1f} s long and the timeline {tl['duration']:.1f} s: it was drawn for other words")
for f in (mp4, jpg): shutil.copyfile(f, videos / f.name)
film_words.write(videos / mp4.name, tl)


def clock(t): return f"{int(t // 60)}:{int(t % 60):02d}"


doc = [f"# {film['name']}", "", f"{reg['title']}. אורך: {clock(tl['duration'])} דקות. קריינות באנגלית, בקול שיצר המודל הפתוח VoxCPM2 (`tools/video/film/voices/`), וכל הכתוב על המסך בעברית.", "",
       f"הסרטון נכתב ב-`tools/video/film/films/{name}.js` ומצויר בקוד (`tools/video/film/README.md`): הצילומים, הלוויין והסימולציות הם אלה של הפרק עצמו. יש בו רק קול, בלי מוזיקה ובלי אפקטים.", ""]
if film.get("clips"): doc += ["## צילומים אמיתיים", ""] + [f"- {c['credit']}: {c['url'].split('/')[-2]} (משנייה {c['a']:g}, {c['d']:g} שניות)" for c in film["clips"].values()] + [""]
if film.get("sources"): doc += ["## מקורות", ""] + [f"- {s}" for s in film["sources"]] + [""]
doc += ["## המילים", "", "| זמן | קריינות | כתובית |", "|---|---|---|"] + [f"| {clock(r['t'])} | {r['say']} | {r['cap']} |" for r in tl["rows"]] + [""]
(videos / f"{out}.script.md").write_text("\n".join(doc), encoding="utf8")

meta = chapter / "data/00-meta.json"; was = meta.read_text(encoding="utf8"); m = json.loads(was); v = m.setdefault("videos", {}).setdefault(out, {}); src, poster = f"videos/{out}-en.mp4", f"videos/{out}-en-poster.jpg"
v.update(title=film["name"], minutes=max(1, round(tl["duration"] / 60)), outline=film["about"], src=src, poster=poster, script=str((videos / f"{out}.script.md").relative_to(ROOT)),
         versions=[dict(lang="en", label="English", note="קריינות באנגלית, כתוביות בעברית", src=src, poster=poster)])
meta.write_text(json.dumps(m, ensure_ascii=False, indent=1) + ("\n" if was.endswith("\n") else ""), encoding="utf8")
print(f"{name}: {clock(length)}, {mp4.stat().st_size / 1e6:.1f} MB -> {src}")
