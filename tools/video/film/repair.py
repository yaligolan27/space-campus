#!/usr/bin/env python3
"""Repairs a few sentences of a finished film, without recording and drawing all of it again.
     repair.py clock <film> <finished.mp4>                                  is the rest of the film where it was, and which seconds have to be drawn
     repair.py join <film> <finished.mp4> <part.mp4> <work folder> <out.mp4>   puts the new pictures and the new voice in their place

Before "clock": change the rows (and what the pictures say) in films/<film>.js, record only these rows ("rows" in ../voice-queue.json, or speak.py --rows)
into the film's work folder, and make the clock again (speak.py --only-clock). The clock of the finished film is the one on origin/main.
Before "join": draw the seconds that "clock" named ("parts" in ../render-queue.json). In "join" everything outside these seconds is copied packet by
packet from the finished film, and the program stops if one of these packets came out different. ROWS=c3,d1 adds rows where only the pictures changed.
"""
import hashlib, json, os, re, subprocess, sys
from pathlib import Path

HERE = Path(__file__).resolve().parent; ROOT = HERE.parents[2]
FILMS = json.loads((HERE.parent / "videos.json").read_text(encoding="utf8")); LANG = os.environ.get("VLANG", "en"); ROWS = os.environ.get("ROWS", "").split(",")
GAP = float(re.search(r"LEAD, TAIL, GAP, SR = [\d.]+, [\d.]+, ([\d.]+)", (HERE / "speak.py").read_text(encoding="utf8"))[1])      # the silence after a row that does not name its own
READ = "global.window={};global.FILM=(d)=>process.stdout.write(JSON.stringify(d.rows));require(process.argv[1])"


def clocks(film):
    f = f"{FILMS[film]['timeline']}/timeline.{LANG}.json"
    return json.loads(subprocess.run(["git", "show", f"origin/main:{f}"], cwd=ROOT, capture_output=True, text=True, check=True).stdout), json.loads((ROOT / f).read_text(encoding="utf8"))


def changed(film):
    """The rows that say something else, as spans of seconds from the start of a row to the start of the next one."""
    old, new = clocks(film); a, b = old["rows"], new["rows"]; rest = {r[0]: r[3] if len(r) > 3 else GAP for r in json.loads(subprocess.run(["node", "-e", READ, str(HERE / "films" / f"{film}.js")], capture_output=True, text=True, check=True).stdout)}
    if [r["id"] for r in a] != [r["id"] for r in b]: sys.exit("the film has other rows now: it has to be drawn whole")
    new_words = [i for i, (x, y) in enumerate(zip(a, b)) if (x["say"], x["cap"]) != (y["say"], y["cap"]) or y["id"] in ROWS]
    if not new_words: sys.exit("no row says anything else than on main")
    for i in new_words:
        if i + 1 < len(b) and abs(b[i + 1]["t"] - a[i + 1]["t"]) > 0.003:
            now = rest[b[i]["id"]]; sys.exit(f"{b[i]['id']}: write {round(now + a[i + 1]['t'] - b[i + 1]['t'], 3)} seconds of silence after it (now {now}) and make the clock again, so that the rest of the film stays where it was")
    moved = [y["id"] for i, (x, y) in enumerate(zip(a, b)) if i not in new_words and (abs(x["t"] - y["t"]) > 0.003 or any(abs(x["cues"][k] - y["cues"].get(k, 0)) > 0.003 for k in x["cues"]))]
    if moved: sys.exit(f"these rows were not changed and still moved: {', '.join(moved)}")
    return [(b[i]["t"], b[i + 1]["t"] if i + 1 < len(b) else new["duration"]) for i in new_words], [b[i]["id"] for i in new_words]


def packets(c, kind):
    s = c.streams.video[0] if kind == "v" else c.streams.audio[0]
    return s, [p for p in c.demux(s) if p.size]


def seconds(film, mp4):
    """From the last key frame before the first new word to the first key frame after the last one: a picture between them cannot be replaced alone."""
    import av
    spans, ids = changed(film); s, p = packets(av.open(str(mp4)), "v"); keys = [round(float(q.pts * s.time_base), 3) for q in p if q.is_keyframe] + [round(float(max(q.pts for q in p) * s.time_base) + 1 / 30, 3)]
    a = max(k for k in keys if k <= spans[0][0]); b = min((k for k in keys if k >= spans[-1][1] - 0.4), default=keys[-1]); return spans, ids, a, b      # the scene of the next row begins 0.4 s before it


def join(film, old, part, work, out):
    import av
    spans, ids, a, b = seconds(film, old); snd = Path(work) / "narration-aac.m4a"
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(Path(work) / "narration.wav"), "-c:a", "aac", "-b:a", "128k", "-ar", "48000", str(snd)], check=True)
    O, O2, P, S = av.open(str(old)), av.open(str(old)), av.open(str(part)), av.open(str(snd))
    (vs, vp), (aus, ap), (ps, pp), (ss, sp) = packets(O, "v"), packets(O2, "a"), packets(P, "v"), packets(S, "a"); tb, at = vs.time_base, aus.time_base; frame = round(1 / 30 / float(tb))
    for x, y, what in ((vs, ps, "pictures"), (aus, ss, "sound")):
        if bytes(x.codec_context.extradata) != bytes(y.codec_context.extradata): sys.exit(f"the {what} of the part were encoded in another way than the film")
    first, last = round(a / float(tb)), round(a / float(tb)) + len(pp) * frame
    if abs(last * float(tb) - b) > 0.02: sys.exit(f"the part holds {len(pp) / 30:.2f} s and the film needs {a:g} to {b:g}")
    if abs(len(ap) - len(sp)) > 2 or ap[0].pts != sp[0].pts: sys.exit("the new voice is not as long as the film")
    shift = first - min(p.pts for p in pp); W = av.open(str(out), "w", options={"movflags": "+faststart"}); wv, wa = W.add_stream_from_template(vs), W.add_stream_from_template(aus)
    for x, y in ((O, W), (vs, wv), (aus, wa)): y.metadata.update({k: v for k, v in x.metadata.items() if k in ("title", "language", "handler_name")})
    new = lambda t: any(u - 0.1 <= t and t + 1024 / 48000 <= v - 0.05 for u, v in spans)      # the voice changes places in the rests around the row
    q = [(float(p.dts * tb), 0, p, p.pts, p.dts) for p in vp if not first <= p.pts < last] + [(float((p.dts + shift) * tb), 0, p, p.pts + shift, p.dts + shift) for p in pp]
    q += [(float(p.pts * at), 1, sp[i] if new(float(p.pts * at)) else p, p.pts, p.dts) for i, p in enumerate(ap)]; q.sort(key=lambda x: x[:2])
    if len([1 for x in q if x[1] == 0]) != len(vp): sys.exit("the film would lose or gain pictures")
    for _, k, p, pts, dts in q: p.stream = wv if k == 0 else wa; p.pts, p.dts = pts, dts; W.mux(p)
    W.close(); check(old, out, a, b, new); print(f"{film}: {', '.join(ids)} -> {out}")


def check(old, out, a, b, new):
    import av
    for kind in "va":
        (s, x), (_, y) = packets(av.open(str(old)), kind), packets(av.open(str(out)), kind); d = [i for i, (p, q) in enumerate(zip(x, y)) if hashlib.md5(bytes(p)).digest() != hashlib.md5(bytes(q)).digest() or p.pts != q.pts]; t = [float(x[i].pts * s.time_base) for i in d]
        if len(x) != len(y) or [u for u in t if not (a - 0.001 <= u < b if kind == "v" else new(u))]: sys.exit(f"packets outside the repaired seconds came out different ({'pictures' if kind == 'v' else 'sound'}): the new file is not good")
        print(f"  {'pictures' if kind == 'v' else 'sound'}: {len(d)} of {len(x)} packets are new" + (f", from {min(t):.2f} to {max(t):.2f} s" if t else ""))
    bad = subprocess.run(["ffmpeg", "-v", "warning", "-i", str(out), "-f", "null", "-"], capture_output=True, text=True).stderr.strip()
    if bad: sys.exit(f"the new file does not play cleanly: {bad[:300]}")


if __name__ == "__main__":
    a = sys.argv[1:]
    if len(a) == 3 and a[0] == "clock" and a[1] in FILMS:
        spans, ids, p, q = seconds(a[1], a[2]); print(f"{a[1]}: {', '.join(ids)} changed, and every other row stands where it was. For ../render-queue.json:\n  \"parts\": {{ \"{a[1]}\": [{p:g}, {q:g}] }}")
    elif len(a) == 6 and a[0] == "join" and a[1] in FILMS: join(*a[1:])
    else: sys.exit(re.sub(r"\A.*?\n", "", __doc__, count=1))
