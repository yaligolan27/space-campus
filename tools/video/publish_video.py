#!/usr/bin/env python3
"""Puts a rendered video on its chapter page: copies the MP4 and the poster, writes its words beside it (tools/film_words.py),
fills the video's block in the chapter's data/00-meta.json and rewrites the script document.

  publish_video.py <name> <en|he> <folder with <out>-<lang>.mp4> [--outline "<text>"]   (default outline: "Suggested outline" in plan.md, else unchanged)

minutes is the length of the first version, rounded to a whole minute. English comes first until a Hebrew version exists;
then Hebrew is the default one and stands first. Run the site build afterwards.
"""
import json, re, shutil, subprocess, sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
sys.path.insert(0, str(ROOT / 'tools'))
import film_words  # noqa: E402
args = sys.argv[1:]
outline = None
if '--outline' in args:
    i = args.index('--outline'); outline = args[i + 1]; del args[i:i + 2]
name, lang, src = args[0], args[1], Path(args[2])
reg = json.load(open(HERE / 'videos.json', encoding='utf-8'))[name]
out, vids = reg['out'], (ROOT / reg['timeline']).parent
NOTE = {'en': ('English', 'קריינות באנגלית, כתוביות בעברית'), 'he': ('עברית', 'קריינות וכתוביות בעברית')}
for f in (f'{out}-{lang}.mp4', f'{out}-{lang}-poster.jpg'):
    shutil.copyfile(src / f, vids / f)
film_words.write(vids / f'{out}-{lang}.mp4', json.load(open(vids / out / f'timeline.{lang}.json', encoding='utf-8')))
meta = vids.parent / 'data' / '00-meta.json'
raw = meta.read_text(encoding='utf-8')
m = json.loads(raw)
v = m['videos'][out]
if not outline and (vids / 'plan.md').exists():        # the storyboard proposes a sharper outline for some videos
    sec = re.search(r'^### `' + name + r'`.*?(?=^### |^## |\Z)', (vids / 'plan.md').read_text(encoding='utf-8'), re.M | re.S)
    hit = sec and re.search(r'Suggested outline: "([^"]+)"', sec.group(0)); outline = hit and hit.group(1)
if outline:
    v['outline'] = outline
langs = [L for L in ('he', 'en') if (vids / f'{out}-{L}.mp4').exists()]
tl = json.load(open(vids / out / f'timeline.{langs[0]}.json', encoding='utf-8'))
v['minutes'] = max(1, round(tl['duration'] / 60))
v['src'], v['poster'] = f'videos/{out}-{langs[0]}.mp4', f'videos/{out}-{langs[0]}-poster.jpg'
v['script'] = str((vids / f'{out}.script.md').relative_to(ROOT))
v['versions'] = [dict(lang=L, label=NOTE[L][0], note=NOTE[L][1], src=f'videos/{out}-{L}.mp4', poster=f'videos/{out}-{L}-poster.jpg') for L in langs]
ind = 1 if raw.startswith('{\n "') else 2
meta.write_text(json.dumps(m, ensure_ascii=False, indent=ind) + ('\n' if raw.endswith('\n') else ''), encoding='utf-8')
doc = HERE / 'docs' / f'{name}.py'                     # the status lines of the script document
d = doc.read_text(encoding='utf-8')
if lang == 'en' and 'ההקלטה והציור בהמשך' in d:
    from datetime import date
    d = re.sub(r"^STATUS = .*$", f"STATUS = 'מצב: הגרסה באנגלית מוכנה ({date.today()}): קריינות באנגלית בקול חינמי של מיקרוסופט (en-US-AndrewNeural), כתוביות בעברית. הקריינות בעברית תוקלט בהמשך.'", d, flags=re.M)
    d = re.sub(r"^TAKES = .*$", "TAKES = 'One take per section; the English takes were recorded and checked with a local speech-to-text model, the Hebrew ones are planned.'", d, flags=re.M)
    d = re.sub(r"^COST = .*$", "COST = 'No credits: a free Microsoft neural voice, a local speech-to-text check, and every picture drawn in code over free NASA pictures (tools/video/assets/README.md).'", d, flags=re.M)
    d = d.replace(' Nothing is recorded or drawn yet.', '')
    doc.write_text(d, encoding='utf-8')
subprocess.run([sys.executable, str(HERE / 'make_doc.py'), name], check=True)
print(f"{name}: {tl['duration']:.1f} s, versions {langs}, {(vids / f'{out}-{lang}.mp4').stat().st_size / 1e6:.1f} MB")
