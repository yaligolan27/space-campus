#!/usr/bin/env python3
"""Puts finished films in their place on the site.
     publish.py <film> <work folder>                one film, from the folder it was finished in (add_sound.sh writes <out>-en.mp4 and <out>-en-poster.jpg there)
     publish.py --ready <folder> <hn04 | hn04_t3>…  every film of a chapter, or these films, from a folder that keeps finished films as <film>.mp4 and <film>-poster.jpg

Copies the film and its poster into the chapter's videos/, writes the words of the film beside them (<out>-en.vtt for a phone, <out>.script.md to read)
and registers the film in the chapter's data/00-meta.json. The title and the outline come from the film: name: 'the riddle in one line', about: 'what it
goes through'. A film that was drawn for other words than those of today is refused. Then: assemble, build, build_web.
"""
import json, shutil, subprocess, sys
from pathlib import Path

HERE = Path(__file__).resolve().parent; ROOT = HERE.parents[2]
sys.path.insert(0, str(ROOT / "tools"))
import film_words  # noqa: E402
FILMS = json.loads((ROOT / "tools/video/videos.json").read_text(encoding="utf8"))
READ = "const o={};global.window={};global.FILM=(d)=>{process.stdout.write(JSON.stringify({rows:d.rows,clips:d.clips,name:d.name,about:d.about,sources:d.sources}))};require(process.argv[1])"


def clock(t): return f"{int(t // 60)}:{int(t % 60):02d}"


def timeline(name): return json.loads((ROOT / FILMS[name]["timeline"] / "timeline.en.json").read_text(encoding="utf8"))


def length(mp4): return float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(mp4)], capture_output=True, text=True, check=True).stdout)


def refuse(name, mp4, jpg):
    """Why this film cannot go to the site, or nothing."""
    for f in (mp4, jpg):
        if not f.is_file(): return f"{name}: {f} is missing"
    long, words = length(mp4), timeline(name)["duration"]
    if abs(long - words) > 0.5: return f"{name}: {mp4} is {long:.1f} s long and the timeline {words:.1f} s: it was drawn for other words"


def publish(name, mp4, jpg):
    film = json.loads(subprocess.run(["node", "-e", READ, str(HERE / "films" / f"{name}.js")], capture_output=True, text=True, check=True).stdout)
    reg = FILMS[name]; videos = (ROOT / reg["timeline"]).parent; chapter = videos.parent; out = reg["out"]; tl = timeline(name)
    shutil.copyfile(mp4, videos / f"{out}-en.mp4"); shutil.copyfile(jpg, videos / f"{out}-en-poster.jpg")
    film_words.write(videos / f"{out}-en.mp4", tl)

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
    print(f"{name}: {clock(tl['duration'])}, {mp4.stat().st_size / 1e6:.1f} MB -> {src}")


args = sys.argv[1:]
if args[:1] == ["--ready"]:
    folder = Path(args[1]); names = [n for a in args[2:] for n in FILMS if n == a or n.startswith(a + "_")]
    work = [(n, folder / f"{n}.mp4", folder / f"{n}-poster.jpg") for n in names]
else:
    name, folder = args[0], Path(args[1]); out = FILMS[name]["out"]
    work = [(name, folder / f"{out}-en.mp4", folder / f"{out}-en-poster.jpg")]
wrong = [x for x in (refuse(*w) for w in work) if x]
if wrong or not work: sys.exit("\n".join(wrong) or "no such film")      # all of them or none
for w in work: publish(*w)
