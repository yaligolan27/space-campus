#!/usr/bin/env python3
"""Course videos, Hebrew narration: check a recording against the script and give every take its word timing.

  align_he.py <video> <takes dir> [--ok "heard=script" ...] [--only A,B]

Reads <takes dir>/he/ALL.mp3 (the whole video read in one go, the takes one after the other) or, when it is missing,
<takes dir>/he/<TAKE>.mp3 for every take. A <TAKE>.mp3 that exists beside ALL.mp3 is a retake and wins over it.
Transcribes with a free recogniser on this machine (ivrit-ai/whisper-large-v3-turbo-ct2, folder in $IVRIT_MODEL; the
transcript is kept in <file>.stt.json) and compares it with the words of <video>_script.py.
Accepted without asking, and printed: numbers written in digits, and words that are spelled differently but sound the
same (הכל / הכול, מוערך / מוארך). Any other difference is printed as CHECK and stops the tool: listen to that spot, then
record the take again or accept it with --ok. A recogniser cannot hear a wrong vowel in a word that is spelled the same.
Writes <TAKE>.json (the script's words with the recording's times) and, from ALL.mp3, <TAKE>.mp3 cut in the pause
between two takes. Then: build_timeline.py he <takes dir> --video <video>.
"""
import difflib, importlib, json, os, re, subprocess, sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
NIQ = re.compile(r"[֑-ׇ]")
UNITS = {w: n for n, ws in {
    0: "אפס", 1: "אחד אחת", 2: "שניים שתיים שני שתי שנים שתים", 3: "שלוש שלושה שלושת", 4: "ארבע ארבעה ארבעת", 5: "חמש חמישה חמשת", 6: "שש שישה ששת שישת",
    7: "שבע שבעה שבעת", 8: "שמונה שמונת", 9: "תשע תשעה תשעת", 10: "עשר עשרה עשרת", 20: "עשרים", 30: "שלושים", 40: "ארבעים",
    50: "חמישים", 60: "שישים", 70: "שבעים", 80: "שמונים", 90: "תשעים", 100: "מאה", 200: "מאתיים", 1000: "אלף", 2000: "אלפיים",
    1000000: "מיליון", 1000000000: "מיליארד"}.items() for w in ws.split()}


def norm(w): return re.sub("אחוזים$", "אחוז", re.sub(r"[^a-z0-9.'א-ת-]", "", NIQ.sub("", w.lower())).strip("-'."))      # "%" may be either


LETTERS = dict(zip("abcdefghijklmnopqrstuvwxyz", "אי בי סי די אי אף גי אייץ איי גיי קיי אל אם אן או פי קיו אר אס טי יו וי דאבליו אקס וואי זד".split()))


GREEK = {"alpha": "אלפא", "beta": "בטא", "gamma": "גמא", "delta": "דלתא", "theta": "תטא", "omega": "אומגה"}


def sound(ws):                                      # letters that sound alike become one letter, silent ones go
    s = re.sub(r"[a-z]", lambda m: LETTERS[m[0]], "".join(ws)).replace("'", "").replace("-", "").replace("וו", "ב")
    return re.sub(r"(.)\1", r"\1", re.sub(r"[ויאעה]", "", s.translate(str.maketrans("טקחשךםןףץ", "תככסכמנפצ"))))


def number(ws):                                     # Hebrew number words, or digits, to one value per number read
    out, cur, big, frac = [], None, 0, None
    def close():
        nonlocal cur, big, frac
        if cur is not None or big:
            v = big + (cur or 0)
            out.append(f"{v}.{frac}" if frac is not None else str(v))
        cur, big, frac = None, 0, None
    toks = []
    for w in ws:
        for t in re.sub(r"(\d)-?(?=[א-ת])", r"\1 ", re.sub(r"([א-ת])-?(?=\d)", r"\1 ", w.replace("-", " "))).split(): toks.append(t)
    for t in toks:
        if re.fullmatch(r"\d+(\.\d+)?", t):
            if "." in t: close(); out.append(t)
            elif frac == "": frac = t
            else: close(); cur = int(t)
            continue
        k = next((t[i:] for i in range(3) if t[i:] in UNITS and (i == 0 or set(t[:i]) <= set("בלמהוכש"))), None)
        if t == "נקודה": frac = ""; continue
        if t == "וחצי" and cur is not None: frac = "5"; continue
        if t in ("מאות",): cur = (cur or 1) * 100; continue
        if t in ("אלפים",): big += (cur or 1) * 1000; cur = None; continue
        if k is None and re.fullmatch(r"[בלמהוכש]{1,3}", t): continue        # a prefix written apart: ל 400
        if k is None: return None
        n = UNITS[k]
        if frac and n == 10 and re.fullmatch(r"0*[1-9]", frac): frac = frac[:-1] + str(10 + int(frac[-1])); continue
        if frac is not None: frac = frac[:-1] + str(n) if re.search(r"[1-9]0$", frac) and 0 < n < 10 else frac + str(n); continue
        if (n in (1000, 2000) and big) or (n == 2000 and cur is not None): close()
        if n >= 1000: big += (cur or 1) * n if cur is not None else n; cur = None
        elif cur is None: cur = n
        elif cur == 0: close(); cur = n
        elif (cur % 100 == 0 and n < 100) or (cur % 10 == 0 and cur % 100 and n < 10) or (0 < cur % 100 < 10 and n == 10): cur += n
        else: close(); cur = n
    close()
    return [p for x in out for p in x.split(".")] or None     # 7.66 is also heard as "7" and "66"


def same_number(A, B):                               # one value, or two numbers read one after the other ("92.8", "15.5")
    b = number(B)
    return bool(b) and (number(A) == b or any((number(A[:k]) or []) + (number(A[k:]) or []) == b for k in range(1, len(A))))


def canon(ws):                                      # sounds, with every number written as its value
    toks = [t for w in ws for t in re.sub(r"(?<=[a-z])(?=\d)|(?<=\d)(?=[a-zא-ת])", " ", w).split()]
    out, i = "", 0
    while i < len(toks):
        j = next((j for j in range(len(toks), i, -1) if number(toks[i:j])), 0)
        if j: out += "#" + "/".join(number(toks[i:j])) + "#"; i = j
        else: out += sound([toks[i]]); i += 1
    return out


def transcribe(mp3):
    out = mp3.with_suffix(".stt.json")
    if not out.exists() or out.stat().st_mtime < mp3.stat().st_mtime:
        import numpy as np
        from faster_whisper import WhisperModel
        raw = subprocess.run(["ffmpeg", "-v", "quiet", "-i", str(mp3), "-ac", "1", "-ar", "16000", "-f", "f32le", "-"], capture_output=True, check=True).stdout
        m = WhisperModel(os.environ["IVRIT_MODEL"], device="cpu", compute_type="int8", cpu_threads=int(os.environ.get("STT_THREADS", "4")))
        segs, _ = m.transcribe(np.frombuffer(raw, np.float32), language="he", word_timestamps=True, beam_size=5, condition_on_previous_text=False)
        words = [{"text": w.word.strip(), "type": "word", "start": round(float(w.start), 3), "end": round(float(w.end), 3)} for s in segs for w in s.words]
        out.write_text(json.dumps({"words": words}, ensure_ascii=False))
    return json.loads(out.read_text())["words"]


def align(name, script, heard, ok):
    """script words (as written) + heard words -> script words with times; differences that are not accepted."""
    one = []                                        # "39" ",880" and "7" ".66" are one number each
    for w in heard:
        if w["text"].endswith("%"):
            if len(w["text"]) > 1: one.append({**w, "text": w["text"][:-1]})
            w = {**w, "text": "אחוז", "start": (w["start"] + w["end"]) / 2}
        w = {**w, "text": GREEK.get(norm(w["text"]), w["text"])}
        if one and re.match(r"[-–]\d", w["text"]) and re.search(r"\d$", one[-1]["text"]):      # "14-16" is read "14 to 16"
            one.append({**w, "text": "עד", "start": one[-1]["end"], "end": w["start"]})
        if not norm(w["text"]): continue
        if one and re.match(r"[.,]\d", w["text"]) and re.search(r"\d$", one[-1]["text"]): one[-1] = {**one[-1], "text": one[-1]["text"] + w["text"], "end": w["end"]}
        else: one.append(w)
    heard = one
    a, b = [norm(w) for w in script], [norm(w["text"]) for w in heard]
    out, bad = [], []
    def share(ws, s, e):
        n, acc = sum(len(norm(x)) for x in ws), 0
        for x in ws:
            t0 = s + (e - s) * acc / n; acc += len(norm(x))
            out.append({"text": x, "type": "word", "start": round(t0, 3), "end": round(s + (e - s) * acc / n, 3)})
    for op, i, j, p, q in difflib.SequenceMatcher(None, a, b, autojunk=False).get_opcodes():
        if op == "equal":
            for x in range(j - i): out.append({**heard[p + x], "text": script[i + x]})
            continue
        s = heard[p]["start"] if p < q else (heard[p - 1]["end"] if p else 0.0)
        e = heard[q - 1]["end"] if p < q else (heard[p]["start"] if p < len(heard) else s + 0.3)
        A, B = a[i:j], b[p:q]
        while len(A) > 1 and len(B) > 1 and sound(A[:1]) == sound(B[:1]): A, B = A[1:], B[1:]          # only the part that differs
        while len(A) > 1 and len(B) > 1 and sound(A[-1:]) == sound(B[-1:]): A, B = A[:-1], B[:-1]
        why = ("sounds the same" if A and B and sound(A) == sound(B) else
               "number" if A and B and (same_number(A, B) or canon(A) == canon(B)) else
               "accepted" if (" ".join(B), " ".join(A)) in ok else None)
        print(f"  {name} {s:7.2f}s  script {' '.join(A)!r}  heard {' '.join(B)!r}  {why or 'CHECK'}")
        if why is None: bad.append((A, B, s))
        if A: share(script[i:j], s, max(e, s + 0.05))
    return out, bad


def main():
    video, base = sys.argv[1], Path(sys.argv[2]) / "he"
    m = importlib.import_module(f"{video}_script")
    ok = {tuple(" ".join(norm(w) for w in s.split()) for s in x.split("=")) for i, x in enumerate(sys.argv) if sys.argv[i - 1] == "--ok"}
    only = sys.argv[sys.argv.index("--only") + 1].split(",") if "--only" in sys.argv else None
    takes = {k: [w for r in ids for w in m.spoken(r, "he").split()] for k, ids in m.TAKES["he"].items()}
    bad, whole = [], base / "ALL.mp3"
    if whole.exists():
        words, b = align("ALL", [w for k in takes for w in takes[k]], transcribe(whole), ok)
        dur = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(whole)], capture_output=True, text=True).stdout)
        r = subprocess.run(["ffmpeg", "-hide_banner", "-i", str(whole), "-af", "silencedetect=noise=-38dB:d=0.12", "-f", "null", "-"], capture_output=True, text=True).stderr
        sil = list(zip(map(float, re.findall(r"silence_start: ([0-9.]+)", r)), map(float, re.findall(r"silence_end: ([0-9.]+)", r))))
        k0, cut = 0, 0.0
        names = list(takes)
        for n, k in enumerate(names):
            ws = words[k0:k0 + len(takes[k])]; k0 += len(ws)
            if n + 1 < len(names):
                e, s = ws[-1]["end"], words[k0]["start"]
                near = [x for x in sil if x[1] >= e - 0.4 and x[0] <= s + 0.4]
                if not near: sys.exit(f"no pause between takes {k} and {names[n + 1]} near {e:.2f} s")
                p = max(near, key=lambda x: x[1] - x[0]); end = (p[0] + p[1]) / 2
            else: end = dur
            f = base / f"{k}.mp3"
            made = base / f"{k}.cut"                # marks a take that was cut from ALL.mp3, so a retake is never overwritten
            if not f.exists() or made.exists():
                subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-ss", f"{cut:.3f}", "-to", f"{end:.3f}", "-i", str(whole), "-c:a", "libmp3lame", "-b:a", "192k", str(f)], check=True)
                made.write_text("")
                (base / f"{k}.json").write_text(json.dumps({"words": [{**w, "start": round(max(0, w["start"] - cut), 3), "end": round(min(end, w["end"]) - cut, 3)} for w in ws]}, ensure_ascii=False))
                bad += [x for x in b if cut <= x[2] < end]
            cut = end
    for k, ws in takes.items():
        if (only and k not in only) or (base / f"{k}.cut").exists(): continue
        words, b = align(k, ws, transcribe(base / f"{k}.mp3"), ok); bad += b
        (base / f"{k}.json").write_text(json.dumps({"words": words}, ensure_ascii=False))
    if bad: sys.exit(f"{video}: {len(bad)} differences to check")
    print(f"{video}: every word matches")


if __name__ == "__main__":
    main()
