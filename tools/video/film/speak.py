#!/usr/bin/env python3
"""The voice of a film and its clock, in English or in Hebrew, for nothing and on our own machine.

  speak.py <film> <work folder> --voice <recording of the narrator> [--lang en|he] [--rows row,row] [--again row,row] [--only-clock]

Reads the rows of films/<film>.js and has every row, a whole paragraph at a time, spoken by VoxCPM2 of OpenBMB (open model, Apache-2.0). The narrator is a
short recording that the same model made from a description in words, so nobody's voice is copied. When the words of that recording stand beside it
(<recording>.txt), the narrator goes on from it, with the same pace and the same way of speaking: this is how a slow narrator stays slow. Every recording is then listened to by a recogniser
and compared with the text, letter by letter; a row that does not fit is recorded again. The rests after sentences are made long enough to take the
sentence in, the faint noise of the recording is taken out, and nothing is added: no music and no effects.

Writes <work>/narration.wav (-16 LUFS) and timeline.<lang>.json in the film's folder of its chapter (videos.json). With English narration the timeline also
holds the Hebrew captions, tied to the voice at every |cue|.
Setting it up: README.md. This python needs torch, voxcpm and soundfile; the one named in HEAR (python3) needs faster-whisper.
"""
import argparse, difflib, hashlib, json, os, re, subprocess, sys, time
from pathlib import Path
import numpy as np

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
MODEL = os.environ.get("VOXCPM_MODEL", "openbmb/VoxCPM2")
EAR = {"he": "ivrit-ai/whisper-large-v3-turbo-ct2", "en": "Systran/faster-whisper-small.en"}
STYLE = "A calm and friendly teacher. Speaks slowly and very clearly, explains one step at a time, with short rests between sentences"
LEAD, TAIL, GAP, SR = 0.7, 2.0, 0.8, 48000
REST = {".": 0.62, "?": 0.75, "!": 0.62, ":": 0.42, ",": 0.22}      # the shortest rest after a stop, in seconds
GOOD, TRIES = 0.985, 4                      # a recording is good when so much of the text is heard in it; three letters are always forgiven, because the listener makes mistakes too
CALM = 152                                  # English words a minute between rests, at most: a row that came out faster is slowed a little, which is not heard
LINE = 52                                   # letters in a caption, at most: one large line, so the picture stays free


def film(name):
    js = "global.window={};global.FILM=(d)=>{process.stdout.write(JSON.stringify({rows:d.rows,clips:d.clips||{}}))};require(process.argv[1])"
    return json.loads(subprocess.run(["node", "-e", js, str(HERE / "films" / f"{name}.js")], capture_output=True, text=True, check=True).stdout)


def clean(s): return re.sub(r"\s+", " ", re.sub(r"\|\w+\||\{[^}]*\}", "", s)).strip()
def spoken(s): return re.sub(r"\s+", " ", re.sub(r"\|\w+\|", "", re.sub(r"[א-ת\"׳'A-Za-z0-9]+\{([^}]*)\}", r"\1", s))).strip()      # word{sound}: a word that the Hebrew voice must be told how to say


# ---- the text and what was heard, as plain letters: numbers in words, and in Hebrew the spellings of one sound taken as one ----
NUM = {"he": {"0": "אפס", "1": "אחת", "2": "שתי", "3": "שלוש", "4": "ארבע", "5": "חמש", "10": "עשר", "12": "שניםעשר", "30": "שלושים", "40": "ארבעים", "50": "חמישים", "60": "שישים", "90": "תשעים", "100": "מאה", "700": "שבעמאות", "2016": "אלפייםוששעשרה"}}
def letters(s, lang):
    s = re.sub(r"\d+", lambda m: NUM.get(lang, {}).get(m[0], m[0]), s.lower())
    return re.sub(r"[^א-ת0-9]", "", s).translate(str.maketrans("ךםןףץ", "כמנפצ")) if lang == "he" else re.sub(r"[^a-z0-9]", "", s)
def loose(s, lang): return letters(s, lang) if lang == "en" else re.sub(r"[ויא]", "", letters(s, lang)).replace("כ", "ק").replace("ת", "ט").replace("ס", "ש") or letters(s, lang)


# In English the listener writes numbers as digits ("600", "1968"), and the text has them in words. Of all the ways to say a number, the one that stands in the text is taken.
UNITS = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split(); TENS = "twenty thirty forty fifty sixty seventy eighty ninety".split()
def cardinal(n, link=""):
    if n < 20: return UNITS[n]
    if n < 100: return TENS[n // 10 - 2] + (" " + UNITS[n % 10] if n % 10 else "")
    for size, name in ((10 ** 9, "billion"), (10 ** 6, "million"), (1000, "thousand"), (100, "hundred")):
        if n >= size: rest = n % size; return f"{cardinal(n // size, link)} {name}" + (f"{link if rest < 100 else ''} {cardinal(rest, link)}" if rest else "")
SHORT = {"ghz": "gigahertz", "mhz": "megahertz", "km": "kilometers", "cm": "centimeters", "mm": "millimeters", "kg": "kilograms", "kw": "kilowatts"}      # and units as signs
def in_words(word, text):
    """a heard word with digits in it -> the words that were said. text: the letters of the whole text"""
    m = re.search(r"\d[\d,]*(\.\d+)?", word)
    if not m: return word
    whole, part = m[0].replace(",", "").split(".") if m[1] else (m[0].replace(",", ""), ""); n = int(whole)
    if n >= 10 ** 12: return word
    ways = [cardinal(n), cardinal(n, " and")] + ([f"{cardinal(n // 100)} {cardinal(n % 100) if n % 100 > 9 else 'oh ' + UNITS[n % 100] if n % 100 else 'hundred'}"] if 1000 < n < 10000 and n % 1000 else []) + [" ".join(UNITS[int(c)] for c in whole)]
    ways += ["a" + w[3:] for w in ways if w.startswith("one ")]; tail = "".join(" " + UNITS[int(c)] for c in part); ways = [w + (" point" + tail if part else "") for w in ways]
    best = max((w for w in ways if letters(w, "en") in text), key=len, default=ways[0]); after = word[m.end():].replace("%", " percent").replace("°", " degrees"); return f"{word[:m.start()]} {best} {after}"


def listen(files, lang):
    """the words the recogniser hears in each file: [[word, from, to], ...]"""
    code = """
import sys, json, subprocess, numpy as np
from faster_whisper import WhisperModel
m = WhisperModel(sys.argv[1], device='cpu', compute_type='int8', cpu_threads=4)
for f in sys.argv[3:]:
    a = np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar','16000','-f','f32le','-'], capture_output=True, check=True).stdout, dtype=np.float32)
    s, _ = m.transcribe(a, language=sys.argv[2], word_timestamps=True, beam_size=3, condition_on_previous_text=False)
    print(json.dumps([[w.word.strip(), round(float(w.start), 3), round(float(w.end), 3)] for q in s for w in q.words], ensure_ascii=False), flush=True)
"""
    out = subprocess.run([os.environ.get("HEAR", "python3"), "-c", code, EAR[lang], lang, *map(str, files)], capture_output=True, text=True)
    if out.returncode: sys.exit(out.stderr[-2000:])
    return [json.loads(l) for l in out.stdout.splitlines() if l.startswith("[")]


def match(text, heard, lang):
    """how well the words fit (0..1), which of them do not, and the heard time of every word of the text"""
    want = clean(text).split(" "); A, own = "", []
    for i, w in enumerate(want):
        l = loose(w, lang); A += l; own += [i] * len(l)
    B, at = "", []; heard = [list(h) for h in heard]
    for i in range(len(heard) - 1, 0, -1):               # "6 ,000" and "8 .2" are one number, and "40 %" is one word
        if re.match(r",\d{3}|\.\d|[%°]", heard[i][0]) and heard[i - 1][0][-1:].isdigit(): heard[i - 1][0] += heard[i][0]; heard[i - 1][2] = heard[i][2]; del heard[i]
    for w, a, b in heard:
        l = loose(SHORT.get(letters(w, "en")) or in_words(w, A) if lang == "en" else w, lang)
        for k in range(len(l)): at.append(a + (b - a) * k / max(1, len(l)))
        B += l
    last = heard[-1][2] if heard else 0; blocks = [b for b in difflib.SequenceMatcher(None, A, B, autojunk=False).get_matching_blocks() if b.size]; got = {i + k: at[j + k] for i, j, n in blocks for k in range(n)}
    t, first = [None] * len(want), {}
    for i, w in enumerate(own): first.setdefault(w, i)
    for w, i in first.items():
        for k in range(3):
            if i + k in got and own[i + k] == w: t[w] = max(0, got[i + k] - 0.05 * k); break
    for i in range(len(t)):                              # a word that was not found stands between its neighbours
        if t[i] is None:
            p = next((t[k] for k in range(i - 1, -1, -1) if t[k] is not None), 0); q = next(((t[k], k) for k in range(i + 1, len(t)) if t[k] is not None), (last, len(t))); t[i] = p + (q[0] - p) / (q[1] - i + 1)
    end = max((at[j + n - 1] for i, j, n in blocks), default=last); end = min((b for _, a, b in heard if b >= end), default=last)
    bad = [want[w] for w in range(len(want)) if loose(want[w], lang) and sum(1 for i, o in enumerate(own) if o == w and i in got) < 0.6 * own.count(w)]
    return sum(b.size for b in blocks) / max(1, len(A)), bad, t, end


# ---- sound ----
def load(f): return np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", str(f), "-af", "highpass=f=65,afftdn=nr=20:nf=-52:tn=1", "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout, dtype=np.float32).copy()
def level(a, w=480): n = len(a) // w; return 20 * np.log10(np.sqrt((a[: n * w].reshape(n, w) ** 2).mean(1)) + 1e-7)     # every 10 ms


def still(a):
    """between words the voice rests in silence, not in the faint noise of the recording"""
    l = level(a); top = np.percentile(l, 90); floor = np.clip(np.percentile(l, 5) + 8, top - 40, top - 28)      # just above the noise of this recording, and never as high as a soft consonant next to a vowel
    on = np.convolve(l > floor, np.ones(5), "same") > 1.5; on = np.convolve(on, np.ones(15), "same") > 0.5      # 7 hundredths before a sound and after it stay as they are
    g = np.convolve(np.where(on, 1.0, 0.015), np.hanning(9) / np.hanning(9).sum(), "same"); return a * np.interp(np.arange(len(a)), np.arange(len(g)) * 480 + 240, g).astype(np.float32)


def slower(a, k):
    """the same voice, k times its speed"""
    out = subprocess.run(["ffmpeg", "-v", "error", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-af", f"rubberband=tempo={k:.4f}:pitchq=quality", "-f", "f32le", "-"], input=a.astype(np.float32).tobytes(), capture_output=True, check=True).stdout
    return np.frombuffer(out, dtype=np.float32).copy()


def quietest(lev, a, b):
    """the middle of the longest quiet stretch between a and b seconds, and its length"""
    i, j = max(0, int(a * 100)), min(len(lev), int(b * 100)); q = lev[i:j]
    if len(q) < 3: return (a + b) / 2, 0
    lo = q < max(q.min() + 9, np.percentile(lev, 90) - 34); best, s = (0, 0), None
    for k, v in enumerate(list(lo) + [False]):
        if v and s is None: s = k
        if not v and s is not None:
            if k - s > best[1] - best[0]: best = (s, k)
            s = None
    return (i + (best[0] + best[1]) / 2) / 100, (best[1] - best[0]) / 100


def shape(a, text, t, end):
    """cuts the row to its words and makes the rests after stops long enough; gives the sound and the new time of every word"""
    lev, want, cut = level(a), clean(text).split(" "), []
    s = max(0, t[0] - 0.12); e = min(len(a) / SR, quietest(lev, end - 0.05, min(len(a) / SR, end + 0.45))[0])
    for i in range(1, len(want)):
        stop = want[i - 1][-1]
        if stop in REST:
            m, l = quietest(lev, max(t[i - 1], t[i] - 0.9), t[i] + 0.12)
            if REST[stop] - l > 0.04 and (l > 0.03 or stop != ","): cut.append((m, REST[stop] - l))
    out, p = [], s
    for m, x in cut + [(e, 0)]:
        q = a[int(p * SR): int(m * SR)].copy(); f = min(len(q) // 2, 240)
        if f: q[:f] *= np.linspace(0, 1, f); q[-f:] *= np.linspace(1, 0, f)
        out += [q, np.zeros(int(x * SR), np.float32)]; p = m
    return np.concatenate(out), [v - s + sum(x for m, x in cut if m <= v + 0.06) for v in t]


# ---- the captions: the Hebrew of a row in pieces of one line, each shown when its words are heard ----
def captions(r, a, b, when):
    he = r[2]; own = clean(he); shown = (r[4] if len(r) > 4 and r[4] else own); marks = [(0, a)]
    for m in re.finditer(r"\|(\w+)\|", he):                          # where every cue stands in the Hebrew, and when it is heard in English
        p = len(clean(he[: m.start()])) / len(own)
        if when[m[1]] > marks[-1][1] + 0.3 and p > marks[-1][0]: marks.append((p, when[m[1]]))
    marks.append((1, b)); at = lambda p: float(np.interp(p, [m[0] for m in marks], [m[1] for m in marks]))
    parts = [p for p in re.split(r"(?<=[.?!:;,])\s+", shown) if p]; q = []
    for p in parts:
        if q and len(q[-1]) + len(p) + 1 <= LINE and q[-1][-1] not in ".?!": q[-1] += " " + p
        else: q.append(p)
    out = []
    for p in q:                                                      # a sentence that is too long for one line
        while len(p) > LINE:
            n = -(-len(p) // LINE); c = p.rfind(" ", 0, int(len(p) / n) + 7); out.append(p[:c]); p = p[c + 1:]
        out.append(p)
    pos, res = 0, []
    for p in out: res.append([round(at(pos / len(shown)) - 0.08, 3), round(at(min(1, (pos + len(p) + 1) / len(shown))) - 0.08, 3), [p]]); pos += len(p) + 1
    res[-1][1] = round(b + 0.35, 3); return res


def main():
    P = argparse.ArgumentParser(); P.add_argument("film"); P.add_argument("work"); P.add_argument("--voice", required=True); P.add_argument("--lang", default="en"); P.add_argument("--style", default=STYLE); P.add_argument("--rows", default=""); P.add_argument("--again", default=""); P.add_argument("--only-clock", action="store_true"); o = P.parse_args()
    work, he = Path(o.work), o.lang == "he"; work.mkdir(parents=True, exist_ok=True); d = film(o.film); words = Path(o.voice).with_suffix(".txt"); goes_on = words.read_text(encoding="utf-8").strip() if words.exists() else ""; tag = hashlib.md5(Path(o.voice).read_bytes() + (goes_on or o.style).encode()).hexdigest()[:6]
    pick, again = [r for r in o.rows.split(",") if r], [r for r in o.again.split(",") if r]; rows = [r for r in d["rows"] if not pick or r[0] in pick]; book = work / f"takes-{'-'.join(pick) or 'all'}.json"; takes = {}
    for f in sorted(work.glob("takes*.json")): [takes.setdefault(k, []).extend(g for g in v if g["file"] not in [x["file"] for x in takes.get(k, [])]) for k, v in json.loads(f.read_text()).items()]
    said = lambda r: r[2] if he else r[1]; key = lambda r: f"{r[0]}-{o.lang}-{tag}-{hashlib.md5(spoken(said(r)).encode()).hexdigest()[:8]}"; model = None
    for r in rows:
        for g in takes.get(key(r), []): fit, g["bad"], *_ = match(said(r), g["words"], o.lang); g["fit"] = round(fit, 4)
    for turn in range(TRIES):                             # everything is recorded, then listened to at once, and what did not fit is recorded again
        need = [r for r in rows if not takes.get(key(r)) or (turn == 0 and r[0] in again) or max(g["fit"] for g in takes[key(r)]) < min(GOOD, 1 - 3 / len(loose(clean(said(r)), o.lang)))]; new = []
        if not need or o.only_clock: break
        if model is None:
            import torch, random
            if not hasattr(torch.jit, "script"): torch.jit.script = lambda f=None, *a, **kw: (f if f is not None else (lambda g: g))      # gone from the newest torch, and only a speed-up here
            torch.set_num_threads(int(os.environ.get("N", "4"))); import soundfile as sf; from voxcpm import VoxCPM; model = VoxCPM.from_pretrained(MODEL, load_denoiser=False, optimize=False)
        for r in need:
            k = key(r); seed = 7 + 11 * len(takes.get(k, [])); f = work / f"{k}-{seed}.wav"; text, t0 = spoken(said(r)), time.time(); new.append((r, k, f, seed))
            if f.exists(): continue
            torch.manual_seed(seed); np.random.seed(seed); random.seed(seed)
            how = dict(text=text, prompt_wav_path=o.voice, prompt_text=goes_on) if goes_on else dict(text=f"({o.style}){text}")
            w = model.generate(**how, reference_wav_path=o.voice, cfg_value=2.0, inference_timesteps=10, retry_badcase=False, max_len=int(len(text.split()) * 0.66 / 0.16 + 14)); sf.write(f, w, model.tts_model.sample_rate)
            print(f"{r[0]:4} seed {seed}: {len(w) / model.tts_model.sample_rate:5.1f} s of sound in {time.time() - t0:.0f} s", flush=True)
        for (r, k, f, seed), heard in zip(new, listen([n[2] for n in new], o.lang)):
            fit, bad, t, end = match(said(r), heard, o.lang); takes.setdefault(k, []).append(dict(file=f.name, fit=round(fit, 4), bad=bad, words=heard)); print(f"{r[0]:4} seed {seed}: fits {fit:.3f} {' '.join(bad)}", flush=True)
        book.write_text(json.dumps(takes, ensure_ascii=False))
    if pick: return
    T, out, track, caps = LEAD, [], [], []
    for r in d["rows"]:
        g = max(takes[key(r)], key=lambda g: g["fit"]); fit, bad, t, end = match(said(r), g["words"], o.lang); a = still(load(work / g["file"])); k = 1 if he else max(0.86, min(1, CALM * (end - t[0]) / 60 / len(t)))
        if k < 0.99: a = slower(a, k); t = [v / k for v in t]; end /= k
        a, t = shape(a, said(r), t, end); a *= 10 ** ((-20 - 20 * np.log10(np.sqrt((a[np.abs(a) > 0.01] ** 2).mean()))) / 20)
        cues, n = {}, 0
        for w in re.sub(r"\s+", " ", said(r)).strip().split(" "):
            m = re.fullmatch(r"\|(\w+)\|", w)
            if m: cues[m[1]] = round(T + t[n], 3)
            else: n += 1
        dur = len(a) / SR; out.append(dict(id=r[0], t=round(T, 3), d=round(dur, 3), off=0, file=g["file"], cues=cues, say=clean(said(r)), cap=(r[4] if len(r) > 4 and r[4] else clean(r[2])))); track.append((T, a))
        if not he: caps += captions(r, T, T + dur, cues)
        T += dur + (r[3] if len(r) > 3 else GAP)
        if bad: print(f"  {r[0]}: heard otherwise: {' '.join(bad)}")
    for p, q in zip(caps, caps[1:]): p[1] = min(p[1], q[0])
    total = round(T - (d["rows"][-1][3] if len(d["rows"][-1]) > 3 else GAP) + TAIL, 3); y = np.zeros(int(total * SR) + SR, np.float32)
    for t, a in track: i = int(t * SR); y[i: i + len(a)] += a
    raw = work / "voice.f32"; y[: int(total * SR)].tofile(raw); src = ["-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", str(raw)]
    loud = float(re.findall(r"I:\s+(-?[\d.]+) LUFS", subprocess.run(["ffmpeg", "-hide_banner", *src, "-af", "ebur128", "-f", "null", "-"], capture_output=True, text=True).stderr)[-1])      # one gain for the whole film, so the rests stay silent
    subprocess.run(["ffmpeg", "-v", "error", "-y", *src, "-af", f"volume={-16 - loud:.2f}dB,alimiter=limit=0.84:level=false", "-ar", str(SR), "-ac", "2", str(work / "narration.wav")], check=True); raw.unlink()
    reg = json.load(open(HERE.parent / "videos.json", encoding="utf-8"))[o.film]; folder = ROOT / reg["timeline"]; folder.mkdir(parents=True, exist_ok=True)
    if reg["poster"]["row"] not in [r["id"] for r in out]: sys.exit(f"videos.json: the still of {o.film} stands on the row {reg['poster']['row']}, and the film has no such row")
    tl = dict(fps=30, w=1280, h=720, lang=o.lang, screen="he", duration=total, voice="VoxCPM2 (OpenBMB, Apache-2.0), a narrator made from a description in words", rows=out, caps=caps, clips={k: round(v["d"] * 30) for k, v in d["clips"].items()})
    (folder / f"timeline.{o.lang}.json").write_text(json.dumps(tl, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    words = sum(len(q["say"].split()) for q in out); talk = sum(q["d"] for q in out); print(f"{o.film}: {total:.1f} s, {words} words, {60 * words / talk:.0f} a minute while speaking, {60 * words / total:.0f} over the film")
    for q in out: print(f"  {q['id']:4} {q['t']:6.1f} {q['t'] + q['d']:6.1f}  {len(q['say'].split()) / q['d'] * 60:4.0f}  {q['cues']}")


if __name__ == "__main__": main()
