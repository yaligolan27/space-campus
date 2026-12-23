#!/usr/bin/env python3
"""Course videos, step 1: measure the narration takes and build the timeline of one language.

  build_timeline.py <lang> <takes dir> [--estimate] [--video <name>]

<name> picks the script module <name>_script.py (default: opening, the course opening video).
<takes dir>/<lang>/<TAKE>.mp3 and <TAKE>.json for every take named in <name>_script.TAKES[lang]
(<TAKE>.json = {"words": [{"text", "start", "end"}, ...]}, the word timing of the take from a real speech-to-text pass;
a script may list in STT_SAME the few ways the transcript writes a spoken word differently, such as numbers in digits).
Writes timeline.<lang>.json into the video's "timeline" folder in videos.json (row start,
duration, caption, cue times; read by the renderer) and <takes dir>/<lang>/narration.wav (the whole narration track,
rows without narration inserted as silence).
With --estimate no audio is needed: durations come from word counts (for drawing before the narration exists).

Every row's words are checked against the script before anything is cut. A row's audio runs from the pause before
it to the pause after it, so cuts never fall inside a word; rows joined from different takes get a natural pause.
"""
import importlib, json, re, subprocess, sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
VIDEO = sys.argv[sys.argv.index("--video") + 1] if "--video" in sys.argv else "opening"
_m = importlib.import_module(f"{VIDEO}_script")
ROWS, TAKES, VOICE, BY_ID, spoken = _m.ROWS, _m.TAKES, _m.VOICE, _m.BY_ID, _m.spoken
SAME = getattr(_m, "STT_SAME", {})          # lang -> [(words the speech-to-text wrote, script words they stand for)]

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / json.load(open(Path(__file__).resolve().parent / "videos.json", encoding="utf-8"))[VIDEO]["timeline"]
SR = 48000
RATE = {"en": 0.414, "he": 0.47}          # seconds per word, for --estimate only


def norm(w):
    w = re.sub(r"[֑-ׇ]", "", w.lower())             # niqqud and cantillation
    return re.sub(r"[^a-z0-9'א-ת-]", "", w).strip("-'")


def same_words(words, lang, name):
    """Speech-to-text words -> script words, only for the pairs the script lists in STT_SAME (time shared by length)."""
    pairs = [([norm(x) for x in a.split()], b.split()) for a, b in SAME.get(lang, [])]
    out, i = [], 0
    while i < len(words):
        for a, b in pairs:
            if [norm(w["text"]) for w in words[i:i + len(a)]] == a:
                s, e, n, acc = words[i]["start"], words[i + len(a) - 1]["end"], sum(len(x) for x in b), 0
                for x in b:
                    t0 = s + (e - s) * acc / n; acc += len(x)
                    out.append({"text": x, "type": "word", "start": round(t0, 3), "end": round(s + (e - s) * acc / n, 3)})
                print(f"  {lang} {name}: heard {' '.join(w['text'] for w in words[i:i + len(a)])!r} = script {' '.join(b)!r}")
                i += len(a); break
        else:
            out.append(words[i]); i += 1
    return out


def run(cmd): return subprocess.run(cmd, capture_output=True, text=True, check=True)


def silences(wav):
    r = subprocess.run(["ffmpeg", "-hide_banner", "-i", str(wav), "-af", "silencedetect=noise=-38dB:d=0.12", "-f", "null", "-"],
                       capture_output=True, text=True)
    st = [float(x) for x in re.findall(r"silence_start: ([0-9.]+)", r.stderr)]
    en = [float(x) for x in re.findall(r"silence_end: ([0-9.]+)", r.stderr)]
    return list(zip(st, en))


def duration(f):
    return float(run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(f)]).stdout.strip())


def main():
    lang = sys.argv[1]
    base = Path(sys.argv[2]) / lang
    estimate = "--estimate" in sys.argv
    takes = {}
    row_take = {}
    for name, ids in TAKES[lang].items():
        for rid in ids:
            if not rid.startswith("x"): row_take[rid] = name
        if estimate: continue
        words = same_words([w for w in json.load(open(base / f"{name}.json"))["words"] if w.get("type", "word") == "word"], lang, name)
        wav = base / f"{name}.wav"
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(base / f"{name}.mp3"), "-ar", str(SR), "-ac", "1", "-c:a", "pcm_s16le", str(wav)], check=True)
        tk = {"words": words, "sil": silences(wav), "dur": duration(wav), "rows": {}, "order": []}
        k = 0
        for rid in ids:                                     # words of each row, checked against the script
            exp = spoken(rid, lang).split()
            got = words[k:k + len(exp)]
            if [norm(w["text"]) for w in got] != [norm(w) for w in exp]:
                sys.exit(f"{lang} take {name}, row {rid}: words {[w['text'] for w in got]} do not match the script {exp}")
            tk["rows"][rid] = (got[0]["start"], got[-1]["end"], got); tk["order"].append(rid); k += len(exp)
        if k != len(words): sys.exit(f"{lang} take {name}: {len(words) - k} words more than the script")
        takes[name] = tk

    def boundary(tk, e, s):                                 # cut point inside the pause between two rows
        best = None
        for a, b in tk["sil"]:
            if b >= e - 0.15 and a <= s + 0.15 and (best is None or (b - a) > (best[1] - best[0])): best = (a, b)
        return max(best[0], best[1] - 0.2) if best else (e + s) / 2

    seg = {}                                                # row -> (take, a, b) inside the take's audio
    for name, tk in takes.items():
        o = tk["order"]
        for i, rid in enumerate(o):
            s, e, _ = tk["rows"][rid]
            a = 0.0 if i == 0 else boundary(tk, tk["rows"][o[i - 1]][1], s)
            b = tk["dur"] if i == len(o) - 1 else boundary(tk, e, tk["rows"][o[i + 1]][0])
            seg[rid] = (name, a, b)

    timeline, parts, t = [], [], 0.0
    narrated = [r for r in ROWS if "dur" not in r]
    for idx, r in enumerate(ROWS):
        rid = r["id"]
        cap = r.get("cap", r.get("he", ""))
        if "dur" in r:
            timeline.append({"id": rid, "t": round(t, 3), "d": r["dur"], "cap": cap, **({"think": True} if r.get("think") else {})})
            parts.append(("tick" if r.get("think") else "sil", r["dur"])); t += r["dur"]; continue
        say = spoken(rid, lang)
        if estimate:
            n = len(say.split()); d = n * RATE[lang] + 0.55 + r.get("hold", 0)
            cues = [round(0.15 + i * RATE[lang], 3) for i in r.get("cues", {}).get(lang, [])]
            timeline.append({"id": rid, "t": round(t, 3), "d": round(d, 3), "cap": cap, "say": say, "voice": [0.15, round(d - 0.55, 3)], "cues": cues})
            t += d; continue
        name, a, b = seg[rid]; tk = takes[name]; s, e, words = tk["rows"][rid]
        # neighbours in the video: a row joined to a different take (or to silence) gets a natural pause
        prev_same = idx > 0 and "dur" not in ROWS[idx - 1] and row_take.get(ROWS[idx - 1]["id"]) == name and \
            tk["order"].index(rid) > 0 and tk["order"][tk["order"].index(rid) - 1] == ROWS[idx - 1]["id"]
        nxt = ROWS[idx + 1] if idx + 1 < len(ROWS) else None
        next_same = nxt is not None and "dur" not in nxt and row_take.get(nxt["id"]) == name and \
            tk["order"].index(rid) + 1 < len(tk["order"]) and tk["order"][tk["order"].index(rid) + 1] == nxt["id"]
        head, tail = s - a, b - e
        pre = post = 0.0
        if not prev_same:
            want = min(max(head, 0.12), 0.3); a = s - min(head, want); pre = max(0.0, want - head)
        if not next_same:
            want = min(max(tail, 0.45), 0.9); b = e + min(tail, want); post = max(0.0, want - tail)
        post += r.get("hold", 0)
        d = pre + (b - a) + post
        cues = [round(pre + words[i]["start"] - a, 3) for i in r.get("cues", {}).get(lang, [])]
        timeline.append({"id": rid, "t": round(t, 3), "d": round(d, 3), "cap": cap, "say": say,
                         "voice": [round(pre + s - a, 3), round(pre + e - a, 3)], "cues": cues})
        if pre > 0: parts.append(("sil", pre))
        parts.append((name, a, b))
        if post > 0: parts.append(("sil", post))
        t += d
    total = t
    OUT.mkdir(parents=True, exist_ok=True)
    screen = getattr(_m, "SCREEN", None)                    # the language of the words on screen, when it is not the voice's
    meta = {"fps": 30, "w": 1280, "h": 720, "lang": lang, **({"screen": screen} if screen else {}), "duration": round(total, 3), "rows": timeline,
            "voice": VOICE[lang] + ("" if not estimate else " (ESTIMATE: no audio yet)")}
    (OUT / f"timeline.{lang}.json").write_text(json.dumps(meta, ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"{lang}: total {total:.2f} s, {len(timeline)} rows" + (" (estimate)" if estimate else ""))
    if estimate: return
    files = []
    for i, p in enumerate(parts):
        f = base / f"part{i:03d}.wav"
        if p[0] == "tick":                                  # time to think: a soft tick every second and two quiet notes at the end
            end = p[1] - 0.6
            beat = f"0.05*sin(2*PI*620*t)*exp(-38*mod(t,1))*lt(t,{end:.3f})"
            bell = "+".join(f"0.07*sin(2*PI*{hz}*t)*exp(-7*(t-{end + dt:.3f}))*gte(t,{end + dt:.3f})" for hz, dt in ((659, 0), (988, 0.16)))
            cmd = ["ffmpeg", "-y", "-loglevel", "error", "-f", "lavfi", "-i", f"aevalsrc='{beat}+{bell}':s={SR}:c=mono", "-t", f"{p[1]:.6f}", "-c:a", "pcm_s16le", str(f)]
        elif p[0] == "sil":
            cmd = ["ffmpeg", "-y", "-loglevel", "error", "-f", "lavfi", "-i", f"anullsrc=r={SR}:cl=mono", "-t", f"{p[1]:.6f}", "-c:a", "pcm_s16le", str(f)]
        else:
            cmd = ["ffmpeg", "-y", "-loglevel", "error", "-i", str(base / f"{p[0]}.wav"), "-af", f"atrim=start={p[1]:.6f}:end={p[2]:.6f},asetpts=PTS-STARTPTS",
                   "-ar", str(SR), "-ac", "1", "-c:a", "pcm_s16le", str(f)]
        subprocess.run(cmd, check=True); files.append(f)
    lst = base / "concat.txt"; lst.write_text("".join(f"file '{f}'\n" for f in files))
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", str(lst), "-c:a", "pcm_s16le", str(base / "narration_raw.wav")], check=True)
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(base / "narration_raw.wav"), "-af", "loudnorm=I=-16:TP=-1.5:LRA=11", "-ar", str(SR), "-ac", "2",
                    str(base / "narration.wav")], check=True)
    for f in files: f.unlink()
    print(f"narration -> {base / 'narration.wav'} ({duration(base / 'narration.wav'):.2f} s)")
    for r in timeline:
        print(f"{r['id']:>4} {r['t']:7.2f} {r['d']:5.2f}  {r.get('say', '')[:70]}")


if __name__ == "__main__":
    main()
