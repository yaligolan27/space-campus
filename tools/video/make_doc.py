#!/usr/bin/env python3
"""Writes the script document <out>.script.md of a video, next to its timeline folder.

  make_doc.py <name>        (the name in videos.json, e.g. ch02_t1)

The lines come from <name>_script.py, the timing from the video's timelines (timeline.he.json, and timeline.en.json
when the video has an English version), and the rest (title, what the video does, scenes, fact log, checks, cost) from
docs/<name>.py next to this file. Fields of docs/<name>.py:
  TITLE, DATE, META_ID (the id in the chapter's data/00-meta.json videos), POSTER (what the poster frame shows), STATUS,
  DOES (list), SCENES (list of (scene, rows, first row id, what is on screen)), SCREEN_NOTE (Hebrew screen and mirroring
  notes; the chapter 1 files call it HEBREW_NOTE), FACTS (list of (id, claim, value, source 1, source 2, notes)),
  CHECKS (list), TAKES (one sentence on the takes), COST.
A timeline built with --estimate (no narration yet) is marked as an estimate at the top of the document.
"""
import importlib, importlib.util, json, re, sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
NAME = sys.argv[1]
REG = json.load(open(HERE / 'videos.json', encoding='utf-8'))[NAME]
sys.path.insert(0, str(HERE))
m = importlib.import_module(NAME + '_script')
spec = importlib.util.spec_from_file_location('doc', HERE / 'docs' / (NAME + '.py'))
D = importlib.util.module_from_spec(spec); spec.loader.exec_module(D)
LANGS = [L for L in ('en', 'he') if (ROOT / REG['timeline'] / f'timeline.{L}.json').exists()]
TLF = {L: json.load(open(ROOT / REG['timeline'] / f'timeline.{L}.json', encoding='utf-8')) for L in LANGS}
TL = {L: {r['id']: r for r in TLF[L]['rows']} for L in LANGS}
DUR = {L: TLF[L]['duration'] for L in LANGS}
ESTL = {L: 'ESTIMATE' in TLF[L].get('voice', '') for L in LANGS}
EST = all(ESTL.values())                       # nothing recorded yet
REC = [L for L in LANGS if not ESTL[L]]        # languages already recorded
EN_FIRST = LANGS == ['en', 'he'] and REC == ['en']   # English recorded, Hebrew planned
OUT = REG['out']
REL = REG['timeline'].rsplit('/', 1)[0]
BOTH = LANGS == ['en', 'he']
page = (HERE / REG['page']).read_text(encoding='utf-8')
SCRIPTS = re.findall(r'<script src="([^"]+)"', page)


def mmss(t, dec=True):
    return f'{int(t // 60)}:{t % 60:04.1f}' if dec else f'{int(t // 60)}:{int(round(t % 60)):02d}'


def cell(s):
    return s.replace('|', '\\|')


def main():
    out = []
    A = out.append
    A(f'# {D.TITLE}')
    A('')
    if EN_FIRST:
        A(f'גרסה 1 ({D.DATE}) · גרסה באנגלית: {mmss(DUR["en"], False)} (קריינות באנגלית, כתוביות בעברית). הקריינות בעברית תוקלט בהמשך; זמני העברית בטבלאות משוערים לפי מספר המילים.')
    elif BOTH:
        A(f'גרסה 1 ({D.DATE}) · שתי גרסאות: אנגלית {mmss(DUR["en"], False)} (קריינות באנגלית, כתוביות בעברית) ועברית {mmss(DUR["he"], False)} (קריינות וכתוביות בעברית)')
    else:
        A(f'גרסה 1 ({D.DATE}) · בעברית בלבד: {mmss(DUR["he"], False)} (קריינות וכתוביות בעברית)')
    A('')
    if EST:
        A('**טיוטה: התזמון כאן משוער לפי מספר המילים, עוד אין קריינות.**')
        A('')
    A(D.STATUS)
    A('')
    A('## What the video does')
    A('')
    for s in D.DOES:
        A('- ' + s)
    A('- The video names no unit, branch or base and no product name. The site and the repository are public.')
    A('')
    A('## Structure')
    A('')
    if BOTH:
        A('| scene | rows | English | Hebrew | on screen |')
        A('|---|---|---|---|---|')
    else:
        A('| scene | rows | starts | on screen |')
        A('|---|---|---|---|')
    for name, rows, first, desc in D.SCENES:
        times = ' | '.join(mmss(TL[L][first]['t'], False) for L in LANGS)
        A(f'| {name} | {rows} | {times} | {cell(desc)} |')
    A('')
    note = getattr(D, 'SCREEN_NOTE', getattr(D, 'HEBREW_NOTE', ''))
    if note:
        A(note)
        A('')
    A('## Narration and captions' + (' (both versions)' if BOTH else ''))
    A('')
    A(('The Hebrew text is the Hebrew narration and also the burned-in Hebrew caption in both versions; ' if BOTH else
       'The Hebrew text is the narration and also the burned-in caption; ') +
      'where the voice was sent other words (numbers as words, niqqud on a word with two readings or a technical term), '
      f'they are in brackets. Times are where each row starts. The source of truth for these lines is `tools/video/{NAME}_script.py`.')
    A('')
    if BOTH:
        A('| id | en | he | English narration | עברית: קריינות וכתובית |')
        A('|---|---|---|---|---|')
    else:
        A('| id | starts | עברית: קריינות וכתובית |')
        A('|---|---|---|')
    for r in m.ROWS:
        rid = r['id']
        times = ' | '.join(mmss(TL[L][rid]['t']) for L in LANGS)
        if 'dur' in r:
            A(f'| {rid} | {times} | ' + (f'({r["dur"]} s without narration) | |' if BOTH else f'({r["dur"]} s without narration) |'))
            continue
        he = r['he'] + (f' [{r["say"]}]' if r.get('say') and r['say'] != r['he'] else '')
        A(f'| {rid} | {times} | ' + (f'{cell(r["en"])} | ' if BOTH else '') + f'{cell(he)} |')
    A('')
    A('## Fact log')
    A('')
    A('| id | claim in the video | value used | source 1 | source 2 | notes |')
    A('|---|---|---|---|---|---|')
    for f in D.FACTS:
        A('| ' + ' | '.join(cell(x) for x in f) + ' |')
    A('')
    A(f'All checked on {D.DATE}.')
    A('')
    A('## Checks done')
    A('')
    for s in D.CHECKS:
        A('- ' + s)
    A('')
    A(f'## Production ({D.DATE})')
    A('')
    if EN_FIRST:
        A(f'- Output: `{REL}/{OUT}-en.mp4` ({mmss(DUR["en"], False)}), 1920x1080, 30 fps, H.264 High@4.1 (CRF 20) + AAC 128 kbps, faststart; poster `{OUT}-en-poster.jpg` ({D.POSTER}, no caption). The chapter page shows it through `videos.{D.META_ID}.versions` in `data/00-meta.json` (one version for now, so no language switch; the Hebrew version is added there when it is recorded).')
        A(f'- English narration: {m.VOICE["en"]}. Hebrew narration: not recorded yet (the `say` text, with niqqud on the words in `MARKED`, is ready). {D.TAKES}')
    elif BOTH:
        A(f'- Output: `{REL}/{OUT}-en.mp4` ({mmss(DUR["en"], False)}) and `{OUT}-he.mp4` ({mmss(DUR["he"], False)}), 1920x1080, 30 fps, H.264 High@4.1 (CRF 20) + AAC 128 kbps, faststart; posters `{OUT}-en-poster.jpg` and `{OUT}-he-poster.jpg` ({D.POSTER}, no caption). The chapter page shows a language switch (English first, Hebrew second) through `videos.{D.META_ID}.versions` in `data/00-meta.json`; the choice is shared with the other videos of the course (`campus:course:apollo:videoLang`).')
        A(f'- English narration: {m.VOICE["en"]}. Hebrew narration: {m.VOICE["he"]}. {D.TAKES}')
    else:
        A(f'- Output: `{REL}/{OUT}-he.mp4` ({mmss(DUR["he"], False)}), 1920x1080, 30 fps, H.264 High@4.1 (CRF 20) + AAC 128 kbps, faststart; poster `{OUT}-he-poster.jpg` ({D.POSTER}, no caption). The chapter page shows it through `videos.{D.META_ID}` in `data/00-meta.json` (one Hebrew version, so no language switch).')
        A(f'- Narration: {m.VOICE["he"]}. {D.TAKES}')
    tl = ' and '.join(f'`{OUT}/timeline.{L}.json`' for L in LANGS)
    if EN_FIRST:
        A(f'- Timing: `{OUT}/timeline.en.json` next to this file, measured from the takes by `tools/video/build_timeline.py --video {NAME}`; `{OUT}/timeline.he.json` is still an estimate from word counts.')
    else:
        A(f'- Timing: {tl} next to this file, ' + ('estimated from word counts by' if EST else 'measured from the takes by') + f' `tools/video/build_timeline.py --video {NAME}`.')
    js = [s for s in SCRIPTS]
    A(f'- Pictures: drawn in code (' + ', '.join(f'`tools/video/{s}`' for s in js) + '); the timeline\'s language picks every word on screen. No video-model generation. Steps: `tools/video/README.md`.')
    A(f'- Cost: {D.COST}')
    A('')
    p = ROOT / REL / f'{OUT}.script.md'
    p.write_text('\n'.join(out), encoding='utf-8')
    print('written', p, len(out), 'lines' + (' (estimate timing)' if EST else ''))


if __name__ == '__main__':
    main()
