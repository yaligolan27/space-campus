#!/usr/bin/env python3
"""The voice and the clock of a film.

  voice.py <film> <work folder> [--again row,row]

Reads the rows of films/<film>.js, records every row with a free Microsoft voice (Edge read-aloud, no key), and writes timeline.en.json into
the film's folder of its chapter (videos.json): when every row and every |cue| is heard, and the Hebrew captions cut into short lines.
A row that was recorded with the same words is not recorded again. The sound itself is put together by sound.py.
Needs the edge-tts package. Behind a proxy: HTTPS_PROXY is used, and SSL_CERT_FILE must point to its CA bundle.
"""
import asyncio, hashlib, json, os, re, subprocess, sys
from pathlib import Path
import edge_tts

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
VOICE, RATE = "en-US-AndrewMultilingualNeural", "-4%"
LEAD, TAIL, GAP = 0.7, 1.6, 0.55
LINE = 46                                   # letters in a line of a caption, at most


def rows(name):
    js = "const fs=require('fs');global.window={};global.FILM=(d)=>{process.stdout.write(JSON.stringify({rows:d.rows,voice:d.voice,rate:d.rate,clips:d.clips||{}}))};require(process.argv[1])"
    return json.loads(subprocess.run(["node", "-e", js, str(HERE / "films" / f"{name}.js")], capture_output=True, text=True, check=True).stdout)


def clean(s): return re.sub(r"\s+", " ", re.sub(r"\|\w+\|", "", s)).strip()
def letters(s): return re.sub(r"[^a-z0-9]", "", s.lower())


async def record(text, voice, rate, mp3):
    for tries in range(12):
        try:
            words, data = [], b""
            async for c in edge_tts.Communicate(text, voice, rate=rate, proxy=os.environ.get("HTTPS_PROXY"), boundary="WordBoundary").stream():
                if c["type"] == "audio": data += c["data"]
                elif c["type"] == "WordBoundary": words.append([c["text"], c["offset"] / 1e7, (c["offset"] + c["duration"]) / 1e7])
            if data and words:
                mp3.write_bytes(data); return words
        except Exception as e:                       # the free service drops some requests
            print("  again:", type(e).__name__, str(e)[:80])
        await asyncio.sleep(1 + tries)
    sys.exit(f"no recording for: {text[:60]}")


def cues(text, words):
    """|x| in the text -> the moment its next word starts, in seconds of the recording"""
    out = {}
    for m in re.finditer(r"\|(\w+)\|", text):
        n, k = len(letters(clean(text[:m.start()]))), 0
        for w, a, _ in words:
            if k >= n: out[m[1]] = a; break
            k += len(letters(w))
        else: sys.exit(f"cue {m[1]} is after the last word: {text[:60]}")
    return out


def lines(s):
    """a piece of Hebrew text as one or two lines of about the same length"""
    if len(s) <= LINE: return [s]
    w, best = s.split(" "), None
    for i in range(1, len(w)):
        a, b = " ".join(w[:i]), " ".join(w[i:]); c = max(len(a), len(b)) + (3 if len(b) > len(a) else 0) - (2 if a[-1] in ",.:;?" else 0)
        if best is None or c < best[0]: best = (c, [a, b])
    return best[1]


def captions(he, a, b):
    """the Hebrew of a row, cut at its stops into pieces of two lines at most, each shown for its share of the time"""
    parts = [p for p in re.split(r"(?<=[.?!:;,])\s+", he.strip()) if p]; out = []
    for p in parts:
        if out and len(out[-1]) + len(p) + 1 <= 1.75 * LINE and not (out[-1][-1] in ".?!" and len(out[-1]) > 0.9 * LINE): out[-1] += " " + p
        else: out.append(p)
    q = []
    for p in out:                                    # a sentence without a stop that is too long for two lines
        while len(p) > 2 * LINE - 6:
            cut = p.rfind(" ", 0, int(len(p) / 2) + 8); q.append(p[:cut]); p = p[cut + 1:]
        q.append(p)
    total, t, res = sum(len(p) + 6 for p in q), a, []
    for p in q:
        d = (b - a) * (len(p) + 6) / total; res.append([round(t, 3), round(t + d, 3), lines(p)]); t += d
    res[-1][1] = round(b + 0.35, 3); return res


async def main():
    name, work = sys.argv[1], Path(sys.argv[2]); work.mkdir(parents=True, exist_ok=True)
    d = rows(name); voice, rate = d.get("voice") or VOICE, d.get("rate") or RATE; reg = json.load(open(HERE.parent / "videos.json", encoding="utf-8"))[name]
    again = sys.argv[sys.argv.index("--again") + 1].split(",") if "--again" in sys.argv else []
    gate = asyncio.Semaphore(4)

    async def one(r):
        text = clean(r[1]); key = hashlib.md5(f"{voice}{rate}{text}".encode()).hexdigest()[:10]; mp3, js = work / f"{r[0]}-{key}.mp3", work / f"{r[0]}-{key}.json"
        if r[0] in again or not (mp3.exists() and js.exists()):
            async with gate: js.write_text(json.dumps(await record(text, voice, rate, mp3)))
        return mp3.name, json.loads(js.read_text())
    got = await asyncio.gather(*(one(r) for r in d["rows"]))
    t, out, caps = LEAD, [], []
    for r, (f, w) in zip(d["rows"], got):
        s, e = w[0][1], w[-1][2]; gap = r[3] if len(r) > 3 else GAP
        out.append(dict(id=r[0], t=round(t, 3), d=round(e - s, 3), off=round(s, 3), file=f, cues={k: round(t + v - s, 3) for k, v in cues(r[1], w).items()}, say=clean(r[1]), cap=r[2]))
        caps += captions(r[2], t - 0.1, t + e - s); t += e - s + gap
    for a, b in zip(caps, caps[1:]): a[1] = min(a[1], b[0])
    total = round(t - (d["rows"][-1][3] if len(d["rows"][-1]) > 3 else GAP) + TAIL, 3)
    if reg["poster"]["row"] not in [r["id"] for r in out]: sys.exit(f"videos.json: the still of {name} stands on the row {reg['poster']['row']}, and the film has no such row")
    clips = {k: round(v["d"] * 30) for k, v in d["clips"].items()}
    folder = ROOT / reg["timeline"]; folder.mkdir(parents=True, exist_ok=True)
    tl = dict(fps=30, w=1280, h=720, lang="en", screen="he", duration=total, voice=f"Microsoft neural voice {voice} (Edge read-aloud)", rows=out, caps=caps, clips=clips)
    (folder / "timeline.en.json").write_text(json.dumps(tl, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    words = sum(len(r["say"].split()) for r in out); print(f"{name}: {total:.1f} s, {words} words, {60 * words / total:.0f} a minute")
    for r in out: print(f"  {r['id']:8} {r['t']:6.1f} {r['t'] + r['d']:6.1f}  {r['cues']}")


asyncio.run(main())
